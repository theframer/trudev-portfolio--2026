"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SkillsScreen from "@/components/SkillsScreen";

export default function TopBar() {
  // Logo on the left, menu on the right; scrolling closes the menu.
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
      <Link className="topbar-logo" href="/" aria-label="TRUDEV, home">
        TRUDEV
      </Link>
      <SkillsScreen />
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
        <a href="/#about">About</a>
        <a href="/#experience">Experience</a>
        <a href="/#projects">Projects</a>
        <a href="/zoho-development/">Zoho work</a>
        <a href="#contact">Contact</a>
        <a href="/Amal_Dev_Anilkumar_Resume.pdf" target="_blank" rel="noopener">Resume</a>
      </nav>
    </header>
  );
}
