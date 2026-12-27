"use client";

import RevealOnScroll from "@/components/RevealOnScroll";
import ScrollScenes from "@/components/ScrollScenes";
import TopBar from "@/components/TopBar";
import ThemeToggle from "@/components/ThemeToggle";
import ScrollArrow from "@/components/ScrollArrow";
import SayHello from "@/components/SayHello";
import { Experience, Intro } from "@/components/Story";
import Work from "@/components/Work";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <RevealOnScroll />

      <ScrollScenes />
      <TopBar />

      <main id="top" className="hp">
        <Intro />
        <Work />
        <Experience />

        <SayHello />
      </main>

      <Footer />
      <ThemeToggle />
      <ScrollArrow />
    </>
  );
}
