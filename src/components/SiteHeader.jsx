import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSwapTyper } from "../hooks/useTypewriter";
import { RESUME_URL } from "../data/site";
import { intro, useIntroDone } from "../lib/intro";

const THEME_KEY = "theme";
const NAMES = ["Hafiz", "zaffie"];

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

function Greeting() {
  const introDone = useIntroDone();
  // When the swarm plays, its cursors type the greeting, so the name starts out already written.
  const [name, isTyping] = useSwapTyper(NAMES, { enabled: introDone, startFull: intro.swarm });
  return (
    <Link to="/" className="greeting" aria-label="Hi, I'm Hafiz, also known as zaffie. Home">
      <span aria-hidden="true">
        Hi, I&apos;m {name}
        {isTyping && <span className="caret" />}
      </span>
    </Link>
  );
}

export default function SiteHeader() {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const isDark = theme === "dark";

  return (
    <header className="site-header">
      <Greeting />

      <nav className="site-nav" aria-label="Primary">
        <button
          type="button"
          className="nav-ico nav-theme"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={isDark}
        >
          {isDark ? (
            <svg {...iconProps}>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
            </svg>
          ) : (
            <svg {...iconProps}>
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          )}
        </button>

        <Link
          to="/projects"
          className={`nav-item nav-projects ${pathname === "/projects" ? "is-active" : ""}`}
          aria-current={pathname === "/projects" ? "page" : undefined}
        >
          <span className="nav-ico">
            <svg {...iconProps}>
              <path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5" />
            </svg>
          </span>
          <svg className="nav-wire" width="120" height="84" viewBox="0 0 120 84" fill="none" aria-hidden="true">
            <path d="M58 25V37" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <span className="nav-label">projects</span>
        </Link>

        <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="nav-item nav-resume">
          <span className="nav-ico">
            <svg {...iconProps}>
              <rect x="3" y="7" width="18" height="13" rx="2.5" />
              <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
            </svg>
          </span>
          <svg className="nav-wire" width="120" height="84" viewBox="0 0 120 84" fill="none" aria-hidden="true">
            <path d="M100 25V58Q100 66 92 66H88" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <span className="nav-label">resume</span>
        </a>
      </nav>
    </header>
  );
}
