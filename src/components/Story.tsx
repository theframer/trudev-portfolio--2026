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

// How I work, in order: who I work with, what I build, what happens after.
const how = [
  ["Understand", "Founders · Owners · Users", "I find the real problem."],
  ["Build", "Architecture · End to end · Review · Release", "AI agents and integrations."],
  ["Stay", "Onboarding · Demos · Training · Handover · Support", "Until people can use it."],
];

// Marker-pen 1, 2, 3 that draw themselves as each step arrives.
const numerals = [
  "M10 28C22 22 32 13 40 6C36 32 35 62 37 92M12 93C28 90 42 91 52 94",
  "M12 24C17 4 49 2 48 26C47 48 20 66 12 92C28 89 42 90 54 93",
  "M12 14C27 3 49 7 46 25C44 39 32 46 22 48C42 44 53 60 49 76C44 96 23 99 9 89",
];

const vars = (values: Record<string, number>) => values as CSSProperties;

// Touch screens only: where one swipe comes to rest, as progress through the scene.
const stopsAt = (...points: number[]) =>
  points.map((point) => <i className="snap" key={point} aria-hidden="true" style={vars({ "--at": point })} />);

export default function Story() {
  return (
    <>
      <section className="scene" data-scene aria-label="How I work" style={vars({ "--n": lines.length })}>
        {stopsAt(0, 0.45, 0.8)}
        <div className="scene-pin">
          {lines.map((line, index) => (
            <div className="step" key={index} style={vars({ "--i": index })}>
              {line}
            </div>
          ))}
          <i className="scroll-hint" aria-hidden="true" />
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
            <p className="appear who" style={vars({ "--from": 0.68 })}>
              Amal Dev Anilkumar, aka Dev
            </p>
            <ol className="how">
              {how.map(([title, who, line], index) => (
                <li className="appear" key={title} style={vars({ "--from": 0.72 + index * 0.07 })}>
                  <svg viewBox="0 0 64 100" aria-hidden="true">
                    <path pathLength={1} d={numerals[index]} />
                  </svg>
                  <div>
                    <h3>{title}</h3>
                    <p>{who}</p>
                    <p>{line}</p>
                  </div>
                </li>
              ))}
            </ol>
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
