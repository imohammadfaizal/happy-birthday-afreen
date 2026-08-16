import { useState, useEffect, useCallback } from "react";
import { moments } from "./moments.js";
import Login from "./Login.jsx";
import { STORAGE_KEY } from "./config.js";
import { useTheme, Hearts, ThemeSwitcher } from "./Theme.jsx";

function MomentCard({ moment, onOpen }) {
  return (
    <button
      className="card"
      onClick={() => onOpen(moment)}
      style={{ animationDelay: `${moment.id * 60}ms` }}
    >
      <div className="card__imageWrap">
        <img
          className="card__image"
          src={moment.image}
          alt={moment.title}
          loading="lazy"
        />
        <span className="card__emoji">{moment.emoji}</span>
      </div>
      <div className="card__body">
        <h3 className="card__title">{moment.title}</h3>
        <p className="card__teaser">{moment.teaser}</p>
        <span className="card__cta">Open the letter →</span>
      </div>
    </button>
  );
}

function Modal({ moment, onClose }) {
  const handleKey = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  if (!moment) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal__box" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <img className="modal__image" src={moment.image} alt={moment.title} />
        <div className="modal__content">
          <div className="modal__emoji">{moment.emoji}</div>
          <h2 className="modal__title">{moment.title}</h2>
          <p className="modal__message">{moment.message}</p>
          <p className="modal__sign">— With all my love</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState(null);
  const [theme, setTheme] = useTheme();
  const [authed, setAuthed] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });

  const handleUnlock = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore storage errors (e.g. private mode) */
    }
    setAuthed(true);
  };

  if (!authed) {
    return <Login onUnlock={handleUnlock} theme={theme} setTheme={setTheme} />;
  }

  return (
    <div className="page">
      <Hearts theme={theme} />

      <header className="hero">
        <p className="hero__eyebrow">a little gift, just for you</p>
        <h1 className="hero__title">For You, My Love</h1>
        <p className="hero__subtitle">
          Twelve little notes for twelve kinds of days. Open the one you need —
          I'll always be inside.
        </p>
      </header>

      <main className="grid">
        {moments.map((m) => (
          <MomentCard key={m.id} moment={m} onOpen={setActive} />
        ))}
      </main>

      <footer className="footer">
        <p>Made with love, for the best person I know.</p>
      </footer>

      <ThemeSwitcher theme={theme} setTheme={setTheme} />

      {active && <Modal moment={active} onClose={() => setActive(null)} />}
    </div>
  );
}
