export function toggleTheme(): void {
  const root = document.documentElement;
  const next = !root.classList.contains("dark");
  root.classList.toggle("dark", next);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", next ? "#14110E" : "#F4F1EA");

  try {
    localStorage.setItem("theme", next ? "dark" : "light");
  } catch (error) {
    // Storage can be unavailable; the class still changes for this session.
  }
}
