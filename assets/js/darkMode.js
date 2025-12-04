// 1. Select elements
// FIX: Use querySelector to get the single element, not a list
const toggleBtn = document.querySelector(".theme-toggle");
const iconSpan = document.getElementById("icon");
const body = document.body;
const image_logo = document.getElementById("image_logo");

// Helper function to update UI (Dry Code Principle)
function applyTheme(theme) {
  if (theme === "dark") {
    body.classList.add("dark-mode");
    iconSpan.textContent = "☀️";
    // FIX: Update text node only, don't overwrite the span using innerHTML
    // Assuming structure is: <button> <span id="icon"></span> Text </button>
    toggleBtn.lastChild.textContent = " Light Mode";
    image_logo.src = "/CarEgo/assets/images/brand/logo-white.png";
  } else {
    body.classList.remove("dark-mode");
    iconSpan.textContent = "🌙";
    toggleBtn.lastChild.textContent = " Dark Mode";
    image_logo.src = "/CarEgo/assets/images/brand/logo-black.png";
  }
}

// 2. Check Local Storage on page load
const currentTheme = localStorage.getItem("theme");

if (currentTheme === "dark") {
  // FIX: Run the full update logic so the Logo changes too
  applyTheme("dark");
}

// 3. Toggle Function
toggleBtn.addEventListener("click", () => {
  // Check current state
  const isDark = body.classList.contains("dark-mode");

  if (isDark) {
    // Switch to Light
    applyTheme("light");
    localStorage.setItem("theme", "light");
  } else {
    // Switch to Dark
    applyTheme("dark");
    localStorage.setItem("theme", "dark");
  }
});
