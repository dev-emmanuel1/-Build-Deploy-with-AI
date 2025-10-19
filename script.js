// --- Theme Toggle Logic ---
const toggleBtn = document.querySelector(".toggle-btn");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  const darkMode = body.classList.contains("dark");
  toggleBtn.textContent = darkMode ? "☀️ Light Mode" : "🌙 Dark Mode";
});
