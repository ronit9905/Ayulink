// ---------------------------
// Load Donors and Needy on Page Load
// ---------------------------
window.addEventListener("DOMContentLoaded", () => {
  fetch("getDonorNeedy.php")
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        const donorList = document.getElementById("donorList");
        const needyList = document.getElementById("needyList");

        donorList.innerHTML = "";
        needyList.innerHTML = "";

        data.donors.forEach(donor => {
          const card = createCard(donor, "donor");
          donorList.appendChild(card);
        });

        data.needy.forEach(needy => {
          const card = createCard(needy, "needy");
          needyList.appendChild(card);
        });
      } else {
        console.error("Error fetching data:", data.error);
      }
    })
    .catch(err => console.error("Fetch error:", err));
});

// ---------------------------
// Tab Switching and Register Button
// ---------------------------
const registerBtn = document.querySelector(".btn-register");

function showTab(tabId, btn) {
  document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
  document.querySelectorAll(".switch-btn").forEach(b => b.classList.remove("active"));

  document.getElementById(tabId).classList.add("active");
  btn.classList.add("active");

  if (tabId === "donors") {
    registerBtn.textContent = "+ Register as Donor";
    registerBtn.onclick = () => openModal("donorModal");
  } else if (tabId === "requests") {
    registerBtn.textContent = "+ Register as Needy";
    registerBtn.onclick = () => openModal("needyModal");
  }
}

// ---------------------------
// Modal Functions
// ---------------------------
function openModal(modalId) {
  if (!modalId) return;
  document.getElementById(modalId).style.display = "flex";
}
function closeModal() {
  document.querySelectorAll(".modal").forEach(modal => modal.style.display = "none");
}
window.onclick = function(event) {
  document.querySelectorAll(".modal").forEach(modal => {
    if (event.target === modal) modal.style.display = "none";
  });
}

// ---------------------------
// Filter Cards by Blood Group
// ---------------------------
function filterCards() {
  let input = document.getElementById("searchInput").value.toUpperCase();
  let activeTab = document.querySelector(".tab-content.active");
  if (!activeTab) return;

  let cards = activeTab.querySelectorAll(".card");
  cards.forEach(card => {
    let bloodText = card.innerText.toUpperCase();
    card.style.display = (bloodText.includes(input) || input === "") ? "block" : "none";
  });
}

// ---------------------------
// Create Card Element
// ---------------------------
function createCard(data, type) {
  const card = document.createElement("div");
  card.classList.add("card");

  if (type === "needy") card.classList.add("urgent");

  // Store ID & type for delete
  card.dataset.id = data.id;
  card.dataset.type = type;

  card.innerHTML = `
    <h3>${data.name}</h3>
    <p><strong>Blood Group:</strong> ${data.blood_group}</p>
    <p><strong>City:</strong> ${data.city}</p>
    <p><strong>Hospital:</strong> ${data.hospital}</p>
    <p><strong>Doctor:</strong> ${data.doctor}</p>
    <div class="contact-icons">
      <a href="tel:${data.phone}" class="phone-icon" title="Call">
        <img src="../images/call.png" alt="Call" width="22" height="22">
      </a>
      <a href="https://wa.me/${data.phone}" target="_blank" class="whatsapp-icon" title="WhatsApp">
        <img src="../images/whatsapp.png" alt="WhatsApp" width="22" height="22">
      </a>
      <button class="delete-icon" title="Delete">&#128465;</button>
    </div>
  `;

  addDeleteFunctionality(card);
  return card;
}

// ---------------------------
// Add Delete Functionality
// ---------------------------
function addDeleteFunctionality(card) {
  const deleteBtn = card.querySelector(".delete-icon");
  if (!deleteBtn) return;

  deleteBtn.addEventListener("click", () => {
    const id = card.dataset.id;
    const type = card.dataset.type;

    if (!id) {
      card.remove(); // fallback
      return;
    }

    if (confirm("Are you sure you want to delete this record?")) {
      const formData = new FormData();
      formData.append("id", id);
      formData.append("type", type);

      fetch("delete.php", { method: "POST", body: formData })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            card.remove();
          } else {
            alert("Error deleting record: " + data.error);
          }
        })
        .catch(err => {
          console.error("Delete fetch error:", err);
          alert("Error deleting record. Please try again.");
        });
    }
  });
}

// ---------------------------
// Donor Form Submission
// ---------------------------
document.getElementById("donorForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);

  fetch("donor.php", { method: "POST", body: formData })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        const cardContainer = document.getElementById("donorList");
        const card = createCard({
          id: data.id,  //  use DB ID
          name: formData.get("name"),
          phone: formData.get("phone"),
          blood_group: formData.get("blood_group"),
          city: formData.get("city"),
          hospital: formData.get("hospital"),
          doctor: formData.get("doctor")
        }, "donor");
        cardContainer.appendChild(card);
        closeModal();
        form.reset();
      } else {
        alert("Error saving donor: " + data.error);
      }
    })
    .catch(err => {
      console.error("Fetch error:", err);
      alert("Error saving donor. Please try again.");
    });
});

// ---------------------------
// Needy Form Submission
// ---------------------------
document.getElementById("needyForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);

  fetch("needy.php", { method: "POST", body: formData })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        const cardContainer = document.getElementById("needyList");
        const card = createCard({
          id: data.id,  //  use DB ID
          name: formData.get("name"),
          phone: formData.get("phone"),
          blood_group: formData.get("blood_group"),
          city: formData.get("city"),
          hospital: formData.get("hospital"),
          doctor: formData.get("doctor")
        }, "needy");
        cardContainer.appendChild(card);
        closeModal();
        form.reset();
      } else {
        alert("Error saving needy: " + data.error);
      }
    })
    .catch(err => {
      console.error("Fetch error:", err);
      alert("Error saving needy. Please try again.");
    });
});
