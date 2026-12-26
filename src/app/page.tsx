"use client";

import { useEffect, useState } from "react";

import ContactForm from "@/components/ContactForm";
import CustomCursor from "@/components/CustomCursor";
import RevealOnScroll from "@/components/RevealOnScroll";
import ScrollScenes from "@/components/ScrollScenes";
import TopBar from "@/components/TopBar";
import ThemeToggle from "@/components/ThemeToggle";
import ScrollArrow from "@/components/ScrollArrow";
import Story from "@/components/Story";
import Work from "@/components/Work";
import Footer from "@/components/Footer";

const CONTACT_PROMPT_SESSION_KEY = "trudev-contact-prompt-shown";

export default function Home() {
  const [showContact, setShowContact] = useState(false);

  // The contact form offers itself once per visit, five seconds in.
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(CONTACT_PROMPT_SESSION_KEY)) return;
    } catch {
      // Still show the form when browser storage is blocked.
    }
    const timer = window.setTimeout(() => {
      setShowContact(true);
      try {
        window.sessionStorage.setItem(CONTACT_PROMPT_SESSION_KEY, "1");
      } catch {}
    }, 5000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <CustomCursor />
      <RevealOnScroll />

      <ScrollScenes />
      <TopBar />

      <main id="top">
        <Story />
        <Work />

        <section className="screen" id="contact" aria-labelledby="say-hello">
          <h2 id="say-hello">Say hello.</h2>
          <p className="screen-links">
            <a href="mailto:amaldevanil129@gmail.com?subject=Project%20Enquiry">Email</a>
            <a href="https://www.linkedin.com/in/amal-dev-anilkumar-295071216" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/theframer" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="/Amal_Dev_Anilkumar_Resume.pdf" download>Resume</a>
          </p>
          <p className="screen-role" id="tools">
            Free tools: <a href="/tools/invoice-generator/">Invoice generator</a>,{" "}
            <a href="/tools/pdf-editor/">PDF editor</a>,{" "}
            <a href="/og-generator/">OG tag generator</a>
          </p>
        </section>
      </main>

      <Footer />
      <ThemeToggle />
      <ScrollArrow />

      {showContact && <ContactForm onClose={() => setShowContact(false)} />}
    </>
  );
}
