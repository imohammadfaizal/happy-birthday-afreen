import { useState, useRef } from "react";
import { AUTH, LOGIN_COPY, WRONG_MESSAGES } from "./config.js";
import { Hearts, ThemeSwitcher } from "./Theme.jsx";

function normalize(value) {
  const trimmed = String(value).trim();
  if (!AUTH.lenient) return trimmed;
  return trimmed.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const matches = (input, expected) => normalize(input) === normalize(expected);

export default function Login({ onUnlock, theme, setTheme }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showUserHint, setShowUserHint] = useState(false);
  const [showPassHint, setShowPassHint] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const attempts = useRef(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (unlocking) return;

    const okUser = matches(username, AUTH.username);
    const okPass = matches(password, AUTH.password);

    if (okUser && okPass) {
      setError("");
      setUnlocking(true);
      setTimeout(() => onUnlock(), 650);
      return;
    }

    // Wrong: pick the next message so it changes every attempt.
    const msg = WRONG_MESSAGES[attempts.current % WRONG_MESSAGES.length];
    attempts.current += 1;
    setError(msg);
    setShake(false);
    // reflow so the shake animation can retrigger
    requestAnimationFrame(() => setShake(true));

    // Nudge her toward the right hint after a couple of tries.
    if (!okUser) setShowUserHint(true);
    else if (!okPass && attempts.current >= 2) setShowPassHint(true);
  };

  return (
    <div className="login">
      <Hearts theme={theme} />

      <form
        className={`login__card${shake ? " login__card--shake" : ""}`}
        onSubmit={handleSubmit}
        onAnimationEnd={() => setShake(false)}
      >
        <p className="login__eyebrow">{LOGIN_COPY.eyebrow}</p>
        <h1 className="login__title">{LOGIN_COPY.title}</h1>
        <p className="login__subtitle">{LOGIN_COPY.subtitle}</p>

        <label className="field">
          <span className="field__row">
            <span className="field__label">{LOGIN_COPY.usernameLabel}</span>
            <button
              type="button"
              className="field__hintBtn"
              onClick={() => setShowUserHint((v) => !v)}
            >
              {LOGIN_COPY.hintLabel}
            </button>
          </span>
          <input
            className="field__input"
            type="text"
            value={username}
            autoComplete="off"
            placeholder={LOGIN_COPY.usernamePlaceholder}
            onChange={(e) => setUsername(e.target.value)}
          />
          {showUserHint && (
            <span className="field__hint">💡 {AUTH.usernameHint}</span>
          )}
        </label>

        <label className="field">
          <span className="field__row">
            <span className="field__label">{LOGIN_COPY.passwordLabel}</span>
            <button
              type="button"
              className="field__hintBtn"
              onClick={() => setShowPassHint((v) => !v)}
            >
              {LOGIN_COPY.hintLabel}
            </button>
          </span>
          <span className="field__inputWrap">
            <input
              className="field__input"
              type={showPassword ? "text" : "password"}
              value={password}
              autoComplete="off"
              placeholder={LOGIN_COPY.passwordPlaceholder}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="field__reveal"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "🙈" : "👀"}
            </button>
          </span>
          {showPassHint && (
            <span className="field__hint">💡 {AUTH.passwordHint}</span>
          )}
        </label>

        {error && (
          <p className="login__error" role="alert">
            {error}
          </p>
        )}

        <button className="login__submit" type="submit" disabled={unlocking}>
          {unlocking ? LOGIN_COPY.unlockingLabel : LOGIN_COPY.submitLabel}
        </button>
      </form>

      <ThemeSwitcher theme={theme} setTheme={setTheme} />
    </div>
  );
}
