// MOBILE MENU TOGGLE
const menuButton = document.getElementById("menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  // Update icon (☰ → ✕)
  const expanded = navLinks.classList.contains("open");
  menuButton.textContent = expanded ? "✕" : "☰";
  menuButton.setAttribute("aria-expanded", expanded);
});

// FORM VALIDATION
const form = document.getElementById("contact-form-id");
const msgBox = document.getElementById("form-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !email) {
    msgBox.textContent = "Please fill in all required fields!";
    msgBox.style.color = "red";
    return;
  }

  msgBox.textContent = "Message sent successfully! 🚀";
  msgBox.style.color = "lightgreen";

  form.reset();
});
