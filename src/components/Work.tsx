import Image from "next/image";
import Link from "next/link";
import Certificates from "@/components/Certificates";
import CountUp from "@/components/CountUp";
import crm1 from "@/assets/images/work/crm-1.webp";
import crm9 from "@/assets/images/work/crm-9.webp";
import suite2 from "@/assets/images/work/suite-2.webp";
import suite4 from "@/assets/images/work/suite-4.webp";
import os2 from "@/assets/images/work/os-2.webp";
import os3 from "@/assets/images/work/os-3.webp";

export const projects = [
  {
    when: "Most recent",
    kind: "crm",
    title: "A multi-tenant CRM",
    text: "My own design, from the first diagram to the release, built and brought to life by the team I led, using current industry frameworks and tools.",
    shots: [
      [crm1, "Properties"],
      [crm9, "Task board"],
    ],
  },
  {
    when: "Before that",
    kind: "suite",
    title: "A buyers agency suite on Zoho",
    text: "An industry product built on Zoho Vertical Studio, with custom widgets, client scripts, workflows, Catalyst and the outside tools a team already uses.",
    shots: [
      [suite2, "Property detail"],
      [suite4, "WhatsApp and SMS"],
    ],
  },
  {
    when: "Alongside",
    kind: "agent",
    title: "An AI agent workspace",
    text: "A service built in parallel: AI agents that take on daily jobs, and ask first when it matters. Built with n8n and VAPI.",
    shots: [
      [os3, "AI manager and jobs"],
      [os2, "Floating chat"],
    ],
  },
] as const;

const facts = [
  ["30+", "projects delivered, international and domestic"],
  ["7", "major builds"],
  ["10+", "industries"],
];

// Window-style screenshots, the same on the home page and the service pages.
export function Shots({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className={`hp-shots ${project.kind}`}>
      {project.shots.map(([shot, name]) => (
        <figure key={name}>
          <figcaption>{name}</figcaption>
          <Image src={shot} alt={`${project.title}: ${name}`} sizes="(max-width: 700px) 92vw, 800px" />
        </figure>
      ))}
    </div>
  );
}

export default function Work() {
  return (
    <>
      <section className="hp-section" id="projects" aria-labelledby="work-title">
        <h2 id="work-title">Work</h2>
        {projects.map((project) => (
          <article className="hp-work" key={project.title}>
            <Shots project={project} />
            <h3>{project.title}</h3>
            <p>
              {project.text}
              {" "}
              <a className="know-more" href="#contact">Know more</a>
            </p>
          </article>
        ))}
      </section>

      <section className="screen" aria-labelledby="zoho-title">
        <div className="reveal" data-reveal>
          <p className="when">My first domain</p>
          <h2 id="zoho-title">Zoho.</h2>
          <p className="note">The whole Zoho One ecosystem, built and connected to the tools a business already uses.</p>
          <ul className="facts">
            {facts.map(([number, label]) => (
              <li key={label}>
                <strong><CountUp value={number} /></strong>
                {label}
              </li>
            ))}
          </ul>
          <p>
            <Link className="hp-wide" href="/zoho-development/">See my Zoho work</Link>
          </p>
          <Certificates />
        </div>
      </section>
    </>
  );
}
