"use client";

import { useState } from "react";

export default function About() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section
      id="about"
      className="content-section about-section"
      aria-labelledby="about-title"
    >
      <div className="section-container">
        <div className="section-intro">

          <h2 id="about-title" className="about-heading">
            NAMASKARAM.
          </h2>
        </div>

        <div className="about-content">
          <div className="about-introduction">
            <p className="about-lead">
              I&apos;m <span className="about-name">Amal Dev Anilkumar</span>, a
              forward deployed engineer and solution architect from Alappuzha,
              Kerala (Keralam), with 4+ years in SaaS and the Zoho ecosystem.
            </p>

            <div className="about-text">
              <p>
                I start with the customer: working with founders and users to
                decide what to build. Then I turn that into architecture, build
                it end to end, review the code and manage the release.
              </p>

              <p>
                I stay through onboarding, demos and support, because the work
                is only done when it helps the people using it.
              </p>
            </div>

            <div
              id="about-additional-content"
              className={`about-text ${
                isExpanded ? "is-expanded" : "is-collapsed"
              }`}
              aria-hidden={!isExpanded}
            >
                            <p>
                One thing I consider in both life and
                profession: <strong>communication.</strong> Even a brilliant
                technical solution fails if people aren&apos;t on the same page.
                As Paul J. Meyer put it,{" "}
                <em>
                  &quot;Communication is the key to personal and career
                  success.&quot;
                </em>
              </p>
            </div>

            <button
              type="button"
              className="about-read-more"
              aria-expanded={isExpanded}
              aria-controls="about-additional-content"
              onClick={() => setIsExpanded((previous) => !previous)}
            >
              {isExpanded ? "Read less" : "Read more"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
