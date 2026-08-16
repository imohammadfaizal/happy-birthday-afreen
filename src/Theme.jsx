import { useEffect, useState } from "react";
import { THEMES, DEFAULT_THEME, THEME_KEY } from "./config.js";

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || DEFAULT_THEME;
    } catch {
      return DEFAULT_THEME;
    }
  });

  useEffect(() => {
    document.body.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  return [theme, setTheme];
}

export function Hearts({ theme }) {
  const active = THEMES.find((t) => t.id === theme);
  if (active && active.hearts === false) return null;
  return (
    <div className="hearts" aria-hidden="true">
      {Array.from({ length: 9 }).map((_, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: `${(i * 11 + 5) % 100}%`,
            animationDelay: `${(i % 5) * 1.8}s`,
            animationDuration: `${12 + (i % 4) * 2}s`,
            fontSize: `${11 + (i % 3) * 5}px`,
          }}
        >
          ❤
        </span>
      ))}
    </div>
  );
}

export function ThemeSwitcher({ theme, setTheme }) {
  return (
    <div className="themebar" role="group" aria-label="Background style">
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`swatch${theme === t.id ? " swatch--active" : ""}`}
          data-swatch={t.id}
          title={t.label}
          aria-label={t.label}
          aria-pressed={theme === t.id}
          onClick={() => setTheme(t.id)}
        />
      ))}
    </div>
  );
}
