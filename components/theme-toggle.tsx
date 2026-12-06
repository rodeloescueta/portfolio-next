"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.classList.contains("light")), []);

  function toggle() {
    const next = !light;
    document.documentElement.classList.toggle("light", next);
    try { localStorage.setItem("theme", next ? "light" : "dark"); } catch {}
    setLight(next);
  }

  return (
    <button
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      className="mono cursor-pointer rounded-full border border-[var(--line2)] bg-[var(--bg2)] px-3 py-1.5 text-[12px] text-[var(--muted)] hover:text-[var(--text)]"
    >
      {light ? "dark" : "light"}
    </button>
  );
}
