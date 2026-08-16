// ============================================================================
//  EDIT EVERYTHING HERE
//  This is the one file to change credentials, hints, and all the login copy.
//  (Note: this is a client-side "cute gate", not real security — anyone who
//   views the page source could find the password. That's fine for a gift.)
// ============================================================================

export const AUTH = {
  username: "beba",
  password: "heytheredelilah",

  // Hints shown when she taps "need a hint?"
  usernameHint: "My nickname for you 😉",
  passwordHint: "The song playing on our very first drive to the airport 🎶",

  // If true, spaces/capitals/punctuation are ignored, so "Hey There Delilah!"
  // still matches "heytheredelilah". Set to false for an exact match.
  lenient: true,
};

// Header + labels on the login screen.
export const LOGIN_COPY = {
  eyebrow: "psst… this one's locked 🔒",
  title: "Hey, it's you 💗",
  subtitle:
    "Just making sure it's really my favorite person. Log in to open your gift.",
  usernameLabel: "Username",
  usernamePlaceholder: "who are you to me?",
  passwordLabel: "Password",
  passwordPlaceholder: "our little tune…",
  hintLabel: "need a hint?",
  submitLabel: "Open my gift 💌",
  unlockingLabel: "Opening…",
};

// Playful messages shown on a wrong username/password.
// They cycle in order, so it changes on every wrong attempt.
export const WRONG_MESSAGES = [
  "Nope 😝 try harder, you totally know this one.",
  "Hmm, not quite. Think about us 💭",
  "Wrong! But I still love you. Try again 💕",
  "So close… okay maybe not 😅 you've got this.",
  "That's not it, cutie. One more time 🎶",
  "Come oooon, you definitely remember this ❤️",
  "Incorrect — little hint: it's *our* song 🎧",
  "Aww, try again my love 🥺",
  "Nuh uh. I believe in you though 💫",
  "Still wrong 😌 but I'd wait forever for you to get it.",
];

// localStorage key used to remember that she already unlocked it.
export const STORAGE_KEY = "gift-unlocked";

// ---- Background variations ----
// Pick which one loads first with DEFAULT_THEME. She can switch live using the
// little swatches at the bottom; her choice is remembered. `hearts: false`
// keeps a theme extra clean (no floating hearts).
export const THEMES = [
  { id: "blush", label: "Blush", hearts: true },
  { id: "aurora", label: "Aurora", hearts: true },
  { id: "peach", label: "Peach", hearts: true },
  { id: "mist", label: "Mist", hearts: false },
  { id: "starry", label: "Starry", hearts: true },
  { id: "ink", label: "Ink", hearts: false },
];
export const DEFAULT_THEME = "blush";
export const THEME_KEY = "gift-theme";
