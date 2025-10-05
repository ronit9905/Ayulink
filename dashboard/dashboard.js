document.addEventListener("DOMContentLoaded", () => {
  const avatar = document.getElementById("userAvatar");
  const dropdown = document.getElementById("userDropdown");
  const usernameSpan = document.getElementById("username");
  const emailSpan = document.getElementById("email");

  // Toggle dropdown
  avatar.addEventListener("click", () => {
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
  });

  window.addEventListener("click", (e) => {
    if (!avatar.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.style.display = "none";
    }
  });

  // Fetch user details from PHP session/database
  fetch('../user_info.php')
    .then(res => res.json())
    .then(data => {
      if (data.error) {
        avatar.textContent = "?";
        usernameSpan.textContent = "Guest";
        emailSpan.textContent = "-";
      } else {
        // Check if username exists
        if (data.username && data.username.length > 0) {
          avatar.textContent = data.username.charAt(0).toUpperCase();
          usernameSpan.textContent = data.username;
        } else {
          avatar.textContent = "?";
          usernameSpan.textContent = "Guest";
        }

        // Check if email exists
        emailSpan.textContent = data.email ? data.email : "-";
      }
    })
    .catch(err => {
      console.error("Error fetching user info:", err);
      avatar.textContent = "?";
      usernameSpan.textContent = "Guest";
      emailSpan.textContent = "-";
    });
});
