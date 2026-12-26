import Image from "next/image";
import Certificates from "@/components/Certificates";
import CountUp from "@/components/CountUp";
import Ribbon from "@/components/Ribbon";
import ZohoCloud from "@/components/ZohoCloud";
import crm1 from "@/assets/images/work/crm-1.webp";
import crm9 from "@/assets/images/work/crm-9.webp";
import suite2 from "@/assets/images/work/suite-2.webp";
import suite4 from "@/assets/images/work/suite-4.webp";
import os2 from "@/assets/images/work/os-2.webp";
import os3 from "@/assets/images/work/os-3.webp";

const projects = [
  {
    when: "Most recent",
    title: "A multi-tenant CRM",
    text: "My own design, from the first diagram to the release, built and brought to life by the team I led, using current industry frameworks and tools.",
    shots: [
      [crm1, "Properties"],
      [crm9, "Task board"],
    ],
  },
  {
    when: "Before that",
    title: "A buyers agency suite on Zoho",
    text: "An industry product built on Zoho Vertical Studio, with custom widgets, client scripts, workflows, Catalyst and the outside tools a team already uses.",
    shots: [
      [suite2, "Property detail"],
      [suite4, "WhatsApp and SMS"],
    ],
  },
  {
    when: "Alongside",
    title: "Agent Time OS",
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

export default function Work() {
  return (
    <>
      <section className="screen" id="work" aria-labelledby="work-title">
        <h2 id="work-title" className="reveal" data-reveal>
          With these skills, here is what I have <em>done</em>.
        </h2>
      </section>

      <Ribbon />

      {projects.map((project) => (
        <section className="project" key={project.title} id={project === projects[0] ? "projects" : undefined}>
          <div className="project-head reveal" data-reveal>
            <p className="when">{project.when}</p>
            <h2>{project.title}</h2>
            <p className="note">{project.text}</p>
          </div>
          <div className="cards">
            {project.shots.map(([shot, name]) => (
              <figure key={name}>
                <figcaption>{name}</figcaption>
                <Image src={shot} alt={`${project.title}: ${name}`} sizes="(max-width: 1100px) 90vw, 800px" />
              </figure>
            ))}
          </div>
        </section>
      ))}

      <section className="screen" aria-labelledby="zoho-title">
        <div className="reveal" data-reveal>
          <p className="when">My first domain</p>
          <h2 id="zoho-title">Zoho.</h2>
          <p className="note">
            A cloud software platform, much like Salesforce, if Zoho is new to
            you. I worked with Zoho Partners, including Premium Partners,
            building automations and connecting it to accounting, communication
            and other business tools.
          </p>
          <ul className="facts">
            {facts.map(([number, label]) => (
              <li key={label}>
                <strong><CountUp value={number} /></strong>
                {label}
              </li>
            ))}
          </ul>
          <ZohoCloud />
          <Certificates />
        </div>
      </section>
    </>
  );
}
