const themeToggle = document.querySelector(".theme-toggle");
const signupForm = document.querySelector(".signup-form");
const formMessage = document.querySelector(".form-message");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    themeToggle.textContent = isDark ? "Light" : "Dark";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  });
}

if (signupForm && formMessage) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "Thanks! You are subscribed for updates.";
    signupForm.reset();
  });
}
