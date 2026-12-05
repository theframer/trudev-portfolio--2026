
"use client";

import { useState } from "react";

export default function Education() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section
      id="education"
      className="content-section education-section"
      aria-labelledby="education-title"
    >
      <div className="section-container">
        <div className="section-intro">
          <p className="section-eyebrow">07 · EDUCATION</p>

          <h2 id="education-title">
            WHERE THE
            <br />
            JOURNEY STARTED.
          </h2>
        </div>

        <div className="education-content">
          <div className="education-details">
            <div className="education-note">
              <span>B.Sc. Computer Science</span>
              <p>University of Kerala, Alappuzha · 2018 to 2022</p>
            </div>

            <div
              id="education-story"
              className={`education-story ${
                isExpanded ? "is-expanded" : "is-collapsed"
              }`}
              aria-hidden={!isExpanded}
              inert={!isExpanded || undefined}
            >
              <p>
                I went into Computer Science not with a clear plan, but with
                confidence that I was good with computers. Binary and algorithms
                proved me partially right. Three years later I had a degree, a
                lot of practical curiosity, and the beginning of a career built
                across different domains, technologies and people.
              </p>
            </div>

            <button
              type="button"
              className="education-toggle"
              aria-expanded={isExpanded}
              aria-controls="education-story"
              onClick={() => setIsExpanded((current) => !current)}
            >
              {isExpanded ? "Close −" : "Read the story +"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
