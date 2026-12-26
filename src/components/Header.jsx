import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

export function Header({ name, position }) {
  const [dark, setDark] = useState(() =>
    document.documentElement.dataset.theme === "dark"
  );

  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem("resume-theme", theme);
    } catch {
      // The choice still applies when storage is disabled.
    }
  }

  return (
    <header className="banner">
      <svg viewBox="0 0 260 180" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="24">
          <path opacity=".13" d="M-38 203 138 27V-46" />
          <path opacity=".27" d="M14 203 175 42V-46" />
          <path opacity=".54" d="M66 203 212 57V-46" />
          <path opacity=".94" d="M118 203 249 72V-46" />
          <path opacity=".30" d="M170 203 286 87" />
        </g>
      </svg>
      <h1>{name}</h1>
      <h2>{position}</h2>
      <button
        className="theme"
        type="button"
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={toggleTheme}
      >
        <FontAwesomeIcon icon={dark ? faSun : faMoon} />
      </button>
    </header>
  );
}
