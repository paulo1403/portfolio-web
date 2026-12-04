import { Moon, Sun } from "lucide-react";
import { toggleTheme } from "../lib/theme";

export function ThemeToggle({ label }: { label: string }) {
  return (
    <button type="button" className="icon-button" onClick={toggleTheme} aria-label={label}>
      <Moon size={16} className="icon-moon" aria-hidden="true" />
      <Sun size={16} className="icon-sun" aria-hidden="true" />
    </button>
  );
}
