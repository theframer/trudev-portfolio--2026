"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import ContactForm from "@/components/ContactForm";
import CustomCursor from "@/components/CustomCursor";
import RevealOnScroll from "@/components/RevealOnScroll";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Clients from "@/components/Clients";
import Experience from "@/components/Experience";
import Work from "@/components/Work";
import Tools from "@/components/Tools";
import Education from "@/components/Education";
import Personal from "@/components/Personal";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SecretCode from "@/components/SecretCode";
import secretKey from "@/assets/icons/secret-key.svg";

export default function Home() {
  const [showContact, setShowContact] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);


  useEffect(() => {
    function handleScroll() {
      const scrollPosition = window.scrollY + window.innerHeight;
      const pageHeight = document.documentElement.scrollHeight;

      setIsAtBottom(scrollPosition >= pageHeight - 10);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handlePageNavigation() {
    window.scrollTo({
      top: isAtBottom ? 0 : document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  }

  function openContactForm() {
    setShowContact(true);
  }

  function closeContactForm() {
    setShowContact(false);
  }

  return (
    <>
      <CustomCursor />

      <RevealOnScroll />

      <Navigation
        onContactClick={openContactForm}
      />

      <main id="top">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Skills />
        <Achievements />
        <Clients />
        <Education />
        <Tools />
        <Personal />
        <Contact />
      </main>

      <Footer />

      <button
  type="button"
  className="secret-button"
  onClick={() => setShowSecret(true)}
  aria-label="Open secret code"
  title="Secret"
>
  <Image
    src={secretKey}
    width={21}
    height={21}
    alt=""
    aria-hidden="true"
  />
</button>

      <button
        type="button"
        className="top-button"
        onClick={handlePageNavigation}
        aria-label={isAtBottom ? "Back to top" : "Go to bottom"}
      >
        {isAtBottom ? "↑︎" : "↓︎"}
      </button>

      {showContact && (
        <ContactForm
          onClose={closeContactForm}
        />
      )}
      {showSecret && (
  <SecretCode
    onClose={() => setShowSecret(false)}
  />
)}
    </>
  );
}
