import type { CSSProperties } from "react";

const lines = [
  <h1 key="1">I hear business <em>ideas</em>.</h1>,
  <p className="big" key="2">We talk until it is clear, and find the <em>gap</em>.</p>,
  <p className="big" key="3">Then I shape the solution and bring it to <em>life</em>.</p>,
];

const companyLogos: Record<string, string> = {
  Wipro: "/clients/wipro.png",
  BruntWork: "/clients/bruntwork.png",
  "OHO Solutions": "/clients/oho-solutions.png",
  "Agent Time": "/clients/agent-time.png",
};

const stops = [
  ["2021", "Wipro", "Cloud Support Engineer", "Kolkata"],
  ["2022", "OHO Solutions", "Zoho Developer, then Senior Lead", "Kochi"],
  ["2025", "BruntWork", "Zoho Developer and Team Lead", "Australian clients"],
  ["2026", "Agent Time", "Technical Team Lead and Solutions Architect", "Australia, remote"],
  ["Next"],
];

const intro = [
  "Amal Dev Anilkumar, aka Dev, a software engineer.",
  "I work closely with business owners, founders and users deciding what to build, or improving what they have built. I turn their ideas and pain points into clear architecture, build it end to end, review the solution and manage the release.",
  "I stay through onboarding, demos and support, because the work is only done when it helps the people using it.",
];

const vars = (values: Record<string, number>) => values as CSSProperties;

// Touch screens only: where one swipe comes to rest, as progress through the scene.
const stopsAt = (...points: number[]) =>
  points.map((point) => <i className="snap" key={point} aria-hidden="true" style={vars({ "--at": point })} />);

export default function Story() {
  return (
    <>
      <section className="scene" data-scene aria-label="How I work" style={vars({ "--n": lines.length })}>
        {stopsAt(0, 0.45, 0.9)}
        <div className="scene-pin">
          {lines.map((line, index) => (
            <div className="step" key={index} style={vars({ "--i": index })}>
              {line}
            </div>
          ))}
        </div>
      </section>

      <section className="hello" data-scene aria-label="Who I am">
        <span id="about" className="hello-end" />
        {stopsAt(0.4, 1)}
        <div className="scene-pin">
          {/* As you scroll, each of the three dots turns into the next piece of ", I'm a". */}
          <p className="namaskaram" data-lift>
            Namaskaram
            {[",", " I'm", " a"].map((word, index) => (
              <span className="morph" key={word} style={vars({ "--from": 0.32 + index * 0.08 })}>
                <b data-word>{word}</b>
                <i aria-hidden="true" />
              </span>
            ))}
          </p>
          <div className="intro">
            <p className="big appear" style={vars({ "--from": 0.64 })}>
              Forward Deployed Engineer.
            </p>
            {intro.map((text, index) => (
              <p className="appear" key={text} style={vars({ "--from": 0.72 + index * 0.07 })}>
                {text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="road" id="experience" data-scene aria-labelledby="road-title" style={vars({ "--n": stops.length })}>
        {stopsAt(...stops.map((_, index) => index / (stops.length - 1)))}
        <div className="scene-pin">
          <h2 id="road-title">4+ years, one <em>road</em>.</h2>
          <div className="road-window">
            <i className="traveller" aria-hidden="true" />
            <ol>
              <svg viewBox="0 0 500 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 50C25 50 25 38 50 38S125 62 150 62S225 38 250 38S325 62 350 62S425 38 450 38S475 50 500 50" />
              </svg>
              {stops.map(([year, place, role, where], index) => (
                <li key={year} style={vars({ "--i": index })}>
                  <strong>{year}</strong>
                  {companyLogos[place] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="company" src={companyLogos[place]} alt={place} />
                  ) : (
                    place && <span>{place}</span>
                  )}
                  {role && <small>{role}</small>}
                  {where && <small>{where}</small>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
