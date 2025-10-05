document.addEventListener('DOMContentLoaded', () => {
    // --- General Elements ---
    const navLinks = document.querySelectorAll('.nav-link');
    const views = {
        'tracker-view': document.getElementById('tracker-view'),
        'trends-view': document.getElementById('trends-view')
    };

    // --- Tracker View Elements ---
    const healthForm = document.getElementById('health-form');
    const historyTableBody = document.querySelector('#history-table tbody');
    
    // --- Trends View Elements ---
    const chartCanvas = document.getElementById('healthChart').getContext('2d');
    const trendsMessage = document.getElementById('trends-message');
    let healthChart = null;
    
    // --- TAB NAVIGATION LOGIC ---
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetView = link.getAttribute('data-view');
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            for (const viewId in views) {
                views[viewId].style.display = viewId === targetView ? 'grid' : 'none';
            }

            if (targetView === 'trends-view') {
                renderChart();
            }
        });
    });

    // --- CORE TRACKER LOGIC ---
    const loadRecords = () => {
        const records = JSON.parse(localStorage.getItem('healthRecords')) || [];
        historyTableBody.innerHTML = '';
        if (records.length === 0) {
            historyTableBody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 2rem;">No records found.</td></tr>';
        } else {
            records.sort((a, b) => new Date(b.date) - new Date(a.date));
            records.forEach(record => {
                const row = document.createElement('tr');
                row.innerHTML = `<td>${new Date(record.date).toLocaleDateString()}</td><td>${record.bp}</td><td>${record.sugar} mg/dL</td><td>${record.weight} kg</td>`;
                historyTableBody.appendChild(row);
            });
        }
    };
    
    healthForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const bpValue = document.getElementById('bp').value;

        // Validation for Blood Pressure format
        const bpPattern = /^\d+\/\d+$/;
        if (!bpPattern.test(bpValue)) {
            alert("Invalid Blood Pressure format. Please use 'Systolic/Diastolic', e.g., 120/80");
            return;
        }
        
        const newRecord = {
            date: new Date().toISOString(),
            bp: bpValue,
            sugar: document.getElementById('sugar').value,
            weight: document.getElementById('weight').value,
        };
        
        const records = JSON.parse(localStorage.getItem('healthRecords')) || [];
        records.push(newRecord);
        localStorage.setItem('healthRecords', JSON.stringify(records));
        
        healthForm.reset();
        loadRecords();
    });

    // --- TRENDS CHART LOGIC ---
    const renderChart = () => {
        const records = JSON.parse(localStorage.getItem('healthRecords')) || [];
        
        if (healthChart) {
            healthChart.destroy();
        }
        
        if (records.length === 0) {
            trendsMessage.textContent = 'No data available to show trends. Add records in the Tracker tab.';
            return;
        }

        trendsMessage.textContent = 'This chart visualizes your health data over time.';
        const labels = records.map(r => new Date(r.date).toLocaleDateString());
        const systolicData = records.map(r => parseInt(r.bp.split('/')[0]) || 0);
        const diastolicData = records.map(r => parseInt(r.bp.split('/')[1]) || 0);
        const sugarData = records.map(r => Number(r.sugar) || 0);

        healthChart = new Chart(chartCanvas, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    { label: 'Systolic BP', data: systolicData, borderColor: '#E53935', tension: 0.1, fill: false },
                    { label: 'Diastolic BP', data: diastolicData, borderColor: '#FFC107', tension: 0.1, fill: false },
                    { label: 'Blood Sugar (mg/dL)', data: sugarData, borderColor: '#3f51b5', tension: 0.1, fill: false }
                ]
            },
            options: { responsive: true, scales: { y: { beginAtZero: false } } }
        });
    };

    // Initial load
    loadRecords();
});