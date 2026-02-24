import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;

  const [theme, setTheme] = useState(prefersDark ? "dark" : "light");
  const [accent, setAccent] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-vi-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (accent) {
      document.documentElement.style.setProperty("--vi-accent", accent);
    } else {
      document.documentElement.style.removeProperty("--vi-accent");
    }
  }, [accent]);

  return (
    <div className="vi-theme-controls">
      <button
        type="button"
        className="vi-theme-btn"
        onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        aria-label="Toggle theme"
      >
        {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
      </button>

      <select
        className="vi-accent-select"
        value={accent}
        onChange={(e) => setAccent(e.target.value)}
        aria-label="Accent colour"
      >
        <option value="">Accent: Default</option>
        <option value="#2563eb">Blue</option>
        <option value="#7c3aed">Purple</option>
        <option value="#16a34a">Green</option>
        <option value="#f59e0b">Amber</option>
        <option value="#ef4444">Red</option>
        <option value="#06b6d4">Cyan</option>
      </select>
    </div>
  );
}