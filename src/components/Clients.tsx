"use client";

import { useEffect, useRef, useState } from "react";

function CountUp({ end }: { end: number }) {
  // Start at the real value so the static HTML renders the correct number.
  // After mount, animate from 0 as an enhancement.
  const [count, setCount] = useState(end);
  const [mounted, setMounted] = useState(false);
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setMounted(true);
    setCount(0);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const element = numberRef.current;
    if (!element) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setCount(end);
      return;
    }

    let animationFrame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();

        const duration = 1200;
        let startTime: number | undefined;

        const animate = (timestamp: number) => {
          if (startTime === undefined) startTime = timestamp;

          const progress = Math.min((timestamp - startTime) / duration, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);

          setCount(Math.round(easedProgress * end));

          if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
          }
        };

        animationFrame = requestAnimationFrame(animate);
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [mounted, end]);

  return <span ref={numberRef}>{count}+</span>;
}

export default function Clients() {
  const [showAllIndustries, setShowAllIndustries] = useState(false);

  const industries = [
    "Real Estate",
    "Healthcare",
    "Education",
    "Automotive",
    "Digital Marketing",
    "Marketing",
    "Financial Services",
    "Accounting",
    "Professional Services",
    "Hospitality",
    "Food & Beverage",
    "Telecommunications",
    "Aged Care",
    "Outsourcing",
    "Payroll & HR",
    "Cybersecurity",
    "Biomedical Engineering",
    "Photography & Videography",
    "Building Materials",
    "Fashion & Apparel",
  ];

  const visibleIndustries = showAllIndustries
    ? industries
    : industries.slice(0, 12);

  return (
    <section id="clients" className="content-section clients-section">
      <div className="section-container">
        <div className="section-intro">
          <p className="section-eyebrow">06 · CLIENTS</p>

          <h2>
            WORKING
            <br />
            ACROSS BORDERS.
          </h2>
        </div>

        <div className="clients-metrics">
          <div className="client-metric">
            <p className="client-metric-number">
              <CountUp end={23} />
            </p>

            <p className="client-metric-label">
              DOMESTIC
              <br />
              CLIENTS
            </p>
          </div>

          <div className="client-metric">
            <p className="client-metric-number">
              <CountUp end={6} />
            </p>

            <p className="client-metric-label">
              INTERNATIONAL
              <br />
              CLIENTS
            </p>
          </div>

          <div className="client-metric">
            <p className="client-metric-number">
              <CountUp end={20} />
            </p>

            <p className="client-metric-label">
              INDUSTRIES
              <br />
              WORKED WITH
            </p>
          </div>
        </div>

        <div className="clients-industries">
          <div className="clients-industries-header">
            <p className="section-eyebrow">INDUSTRIES</p>
          </div>

          <div className="experience-tags">
            {visibleIndustries.map((industry) => (
              <span key={industry}>{industry}</span>
            ))}
          </div>

          <button
            type="button"
            className="industries-toggle"
            onClick={() => setShowAllIndustries((previous) => !previous)}
            aria-expanded={showAllIndustries}
          >
            {showAllIndustries ? "Show Less" : "Show All Industries"}
            <span aria-hidden="true">{showAllIndustries ? " ↑" : " ↓"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
