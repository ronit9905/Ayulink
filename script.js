// Form validation for donor
function validateDonor() {
  let contact = document.querySelector("input[name='contact']").value;
  if (isNaN(contact) || contact.length < 10) {
    alert("Please enter a valid 10-digit contact number.");
    return false;
  }
  return true;
}

// Example chart for Health Tracker
window.onload = function() {
  let ctx = document.getElementById("healthChart");
  if (ctx) {
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ["Day 1", "Day 2", "Day 3"],
        datasets: [{
          label: 'Blood Pressure',
          data: [120, 130, 125],
          borderColor: 'red',
          fill: false
        }]
      }
    });
  }
};
// Animate feature cards one after another
window.addEventListener("load", () => {
  let cards = document.querySelectorAll(".slide-up");
  cards.forEach((card, i) => {
    card.style.animationDelay = `${i * 0.5}s`;
  });
});

