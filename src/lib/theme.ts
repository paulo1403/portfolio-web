export function toggleTheme(): void {
  const root = document.documentElement;
  const next = !root.classList.contains("dark");
  root.classList.toggle("dark", next);

  try {
    localStorage.setItem("theme", next ? "dark" : "light");
  } catch (error) {
    // Storage can be unavailable; the class still changes for this session.
  }
}
