"use client";

import { useEffect, useState } from "react";

import ContactForm from "@/components/ContactForm";
import RevealOnScroll from "@/components/RevealOnScroll";
import ScrollScenes from "@/components/ScrollScenes";
import TopBar from "@/components/TopBar";
import ThemeToggle from "@/components/ThemeToggle";
import ScrollArrow from "@/components/ScrollArrow";
import SayHello from "@/components/SayHello";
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
      <RevealOnScroll />

      <ScrollScenes />
      <TopBar />

      <main id="top">
        <Story />
        <Work />

        <SayHello />
      </main>

      <Footer />
      <ThemeToggle />
      <ScrollArrow />

      {showContact && <ContactForm onClose={() => setShowContact(false)} />}
    </>
  );
}
