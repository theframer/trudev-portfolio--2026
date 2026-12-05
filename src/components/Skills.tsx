"use client";

import { useState } from "react";

const skillGroups = [
  {
    number: "01",
    title: "SAAS & ARCHITECTURE",
    skills: [
      "Multi-Tenant SaaS",
      "Database per Tenant (Neon)",
      "Prisma",
      "Node.js",
      "pnpm Monorepo",
      "Turborepo",
      "Webhooks",
    ],
  },
  {
    number: "02",
    title: "FRONTEND & LANGUAGES",
    skills: [
      "Next.js",
      "TypeScript",
      "React",
      "JavaScript",
      "HTML5",
      "CSS3",
      "SQL",
      "Python (basic)",
    ],
  },
  {
    number: "03",
    title: "SECURITY",
    skills: [
      "Better Auth",
      "OAuth 2.0",
      "RBAC",
      "TOTP 2FA",
      "AES-256-GCM",
      "Audit Logging",
    ],
  },
  {
    number: "04",
    title: "INTEGRATIONS",
    skills: [
      "REST",
      "SOAP",
      "MCP",
      "Postman",
      "Xero OAuth",
      "Twilio",
    ],
  },
  {
    number: "05",
    title: "ZOHO",
    skills: [
      "CRM",
      "Deluge",
      "Creator",
      "Desk",
      "Analytics",
      "Catalyst",
      "MCP",
      "Vertical Studio",
      "Books",
      "Forms",
    ],
  },
  {
    number: "06",
    title: "AI & AUTOMATION",
    skills: [
      "VAPI",
      "n8n",
      "Claude Code",
      "Google Antigravity",
      "LM Studio",
    ],
  },
  {
    number: "07",
    title: "DELIVERY",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "GitHub Actions CI",
      "Requirements Analysis",
      "Business Process Design",
    ],
  },
];

export default function Skills() {
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);

  const toggleGroup = (number: string) => {
    setExpandedGroups((previous) =>
      previous.includes(number)
        ? previous.filter((item) => item !== number)
        : [...previous, number]
    );
  };

  return (
    <section
      id="skills"
      className="content-section skills-section"
      aria-labelledby="skills-title"
    >
      <div className="section-container">
        <div className="section-intro">
          <p className="section-eyebrow">04 · SKILLS</p>

          <h2 id="skills-title">
            WHAT I
            <br />
            WORK WITH.
          </h2>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => {
            const isExpanded = expandedGroups.includes(group.number);
            const visibleSkills = isExpanded
              ? group.skills
              : group.skills.slice(0, 5);

            return (
              <article className="skill-group" key={group.number}>
                <span className="skill-number">{group.number}</span>

                <h3>{group.title}</h3>

                <ul>
                  {visibleSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>

                {group.skills.length > 5 && (
                  <button
                    type="button"
                    className="skills-toggle"
                    aria-expanded={isExpanded}
                    onClick={() => toggleGroup(group.number)}
                  >
                    {isExpanded ? "Show Less" : "Show All Skills"}
                    <span aria-hidden="true">
                      {isExpanded ? " ↑" : " ↓"}
                    </span>
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
