"use client";


import Link from "next/link";
import { services } from "@/data/services";

// The same places as the menu at the top. Skills opens its full screen, so it is a button.
const footerLinks = [
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Say hello", href: "#contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Service", href: "/terms-of-service/" },
  { label: "Data Deletion", href: "/data-deletion/" },
  { label: "Contact", href: "/contact/" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <a href="#top" aria-label="TRUDEV, back to top">
            TRUDEV
          </a>

          <p>
            <span>Forward Deployed Engineer</span>
            <span>Kerala, India</span>
          </p>
        </div>

        <nav className="footer-navigation" aria-label="Footer navigation">
          <button type="button" onClick={() => document.querySelector<HTMLButtonElement>(".topbar .skills-open")?.click()}>
            Skills
          </button>
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <nav className="footer-legal-navigation" aria-label="Services">
          {services.map((service) => (
            <Link key={service.path} href={service.path}>
              {service.label}
            </Link>
          ))}
        </nav>

        <nav className="footer-legal-navigation" aria-label="Legal">
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="footer-bottom">
          <span>TRUDEV © {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
