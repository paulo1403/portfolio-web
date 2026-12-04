import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { toggleTheme } from "../lib/theme";

export function ThemeToggle({ label }: { label: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const handleClick = () => {
    toggleTheme();
    setDark(document.documentElement.classList.contains("dark"));
  };

  return (
    <button
      type="button"
      className="icon-button"
      onClick={handleClick}
      aria-label={label}
      aria-pressed={dark}
    >
      <Moon size={16} className="icon-moon" aria-hidden="true" />
      <Sun size={16} className="icon-sun" aria-hidden="true" />
    </button>
  );
}
