import { useEffect, useRef } from "react";
import Ribbon from "@/components/Ribbon";

const companyLogos: Record<string, string> = {
  Wipro: "/clients/wipro.png",
  BruntWork: "/clients/bruntwork.png",
  "OHO Solutions": "/clients/oho-solutions.png",
  "Agent Time": "/clients/agent-time.png",
};

const stops = [
  ["2021", "Wipro", "Cloud Support Engineer", "Kolkata", "8m"],
  ["2022", "OHO Solutions", "Zoho Developer, then Senior Lead", "Kochi", "2y 8m"],
  ["2025", "BruntWork", "Zoho Developer and Team Lead", "Australian clients", "1y 7m"],
  ["2026", "Agent Time", "Technical Team Lead and Solutions Architect", "Australia, remote", "1y 7m"],
  ["Next"],
];

export function Intro() {
  return (
    <>
      <section className="hp-hero">
        <h1 className="hp-square">
          {/* One square: first name across the top, surname down the right, role filling the rest.
              textLength stretches each line to its exact space on every screen. */}
          <svg viewBox="0 0 1000 1000" role="img" aria-label="I&rsquo;m Amal Dev Anilkumar, Forward Deployed Engineer.">
            <text className="red" x="0" y="200" fontSize="233" textLength="1000" lengthAdjust="spacingAndGlyphs">I&rsquo;m Amal Dev</text>
            {" "}
            <text className="red" transform="translate(780 224) rotate(90)" fontSize="256" textLength="776" lengthAdjust="spacingAndGlyphs">Anilkumar</text>
            {" "}
            <text x="0" y="468" fontSize="287" textLength="756" lengthAdjust="spacingAndGlyphs">Forward</text>
            {" "}
            <text x="0" y="734" fontSize="287" textLength="756" lengthAdjust="spacingAndGlyphs">Deployed</text>
            {" "}
            <text x="0" y="1000" fontSize="287" textLength="756" lengthAdjust="spacingAndGlyphs">Engineer.</text>
          </svg>
        </h1>
        <p className="hp-actions">
          <a className="hp-go" href="#contact">Hire Me</a>
          <a className="hp-go" href="/Amal_Dev_Anilkumar_Resume.pdf" target="_blank" rel="noopener">Resume</a>
        </p>
        <i className="hp-scroll" aria-hidden="true" />
      </section>

      <section className="hp-section" id="about" aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        <p className="hp-lead">
          <span>I&rsquo;m Amal Dev Anilkumar.</span> <span>I talk business with founders,</span>{" "}
          <span>owners and anyone with an idea.</span> <span>I find the real problems,</span>{" "}
          <span>build the software, AI agents</span> <span>and integrations,</span>{" "}
          <span>and stay until people can use it.</span>
        </p>
      </section>

      <Ribbon />
    </>
  );
}

export function Experience() {
  const list = useRef<HTMLOListElement>(null);

  // The line fills from the newest job down to the first as you scroll.
  // The bar at the end of the line says how long was served there; BruntWork and Agent Time count as one stretch.
  useEffect(() => {
    const update = () => {
      const el = list.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - top) / height));
      el.style.setProperty("--p", p.toFixed(3));
      const jobs = [...el.querySelectorAll<HTMLElement>("li[data-time]")];
      const here = jobs.findLast((job) => job.offsetTop <= p * height) ?? jobs[0];
      el.querySelector(".hp-dot")!.textContent = here.dataset.time!;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section className="hp-section" id="experience" aria-labelledby="road-title">
      <h2 id="road-title">4+ years</h2>
      <ol className="hp-jobs" ref={list}>
        {stops.slice(0, -1).reverse().map(([year, place, role, where, time]) => (
          <li key={year} data-time={time}>
            <strong>{year}</strong>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={companyLogos[place!]} alt={place} width={160} height={40} />
            <p>
              {role}
              <small>{where}</small>
            </p>
          </li>
        ))}
        <li className="hp-dot" aria-hidden="true" />
      </ol>
    </section>
  );
}
