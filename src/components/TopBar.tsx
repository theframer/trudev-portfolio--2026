"use client";

import { useEffect, useState } from "react";
import SkillsScreen from "@/components/SkillsScreen";

export default function TopBar() {
  // Centred at the top of the page; splits to the two corners once scrolling starts.
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 40);
      setOpen(false);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={`topbar${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <a className="topbar-logo" href="#top" aria-label="TRUDEV, back to top">
        TRUDEV
      </a>
      {/* Phones and tablets: always there, opens the visitor's own mail app. */}
      <a className="mail-button" href="mailto:amaldevanil129@gmail.com" aria-label="Email me">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      </a>
      {/* Phones only: the tabs fold into this once scrolling starts. */}
      <button
        type="button"
        className="menu-button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="primary-nav" aria-label="Primary" onClick={() => setOpen(false)}>
        <SkillsScreen />
        <a href="/#about">About</a>
        <a href="/#experience">Experience</a>
        <a href="/#projects">Projects</a>
        <a href="#contact">Contact</a>
        {/* Desktop only: smaller screens have the envelope icon instead. */}
        <a className="nav-mail" href="mailto:amaldevanil129@gmail.com">Email me</a>
      </nav>
    </header>
  );
}
