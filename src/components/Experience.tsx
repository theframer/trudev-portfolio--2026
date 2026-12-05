"use client";

import { useState } from "react";

const experiences = [
  {
    number: "01",
    title: "Technical Team Lead & Solutions Architect",
    company: "Agent Time",
    location: "Remote (Australia)",
    duration: "JUN 2026 - PRESENT",
    visibleBullets: [
      "Directing a 5-person cross-functional team. Sole owner of the codebase, reviewing every pull request with merge authority.",
      "Architecting a multi-tenant vertical SaaS monorepo (Next.js 15, TypeScript, Prisma, Neon Postgres) with database-per-tenant isolation and automated tenant identity verification.",
    ],
    moreBullets: [
      "Built the core service layer and role-based access control with a central authorize() gate on standard API routes.",
      "AES-256-GCM encryption for provider credentials and agency database connection strings, with append-only, trigger-enforced audit logging.",
      "Xero (OAuth 2.0) and Twilio SMS/WhatsApp integrations with signature-verified inbound webhooks and a single messaging service layer.",
      "GitHub Actions CI and an expand/contract migration strategy.",
      "Property data widgets in Zoho CRM as a paid add-on on Zoho Catalyst with credit ledgers.",
      "Built and sold a vertical CRM for real estate buyers agencies on Zoho Vertical Studio, then moved to a CRM built from scratch.",
      "Connected Claude to Zoho CRM and Vertical Studio through Zoho MCP, and built an AI voice calling workflow with VAPI and n8n.",
    ],
    tags: ["Next.js", "TypeScript", "Prisma", "Neon", "Zoho", "VAPI", "Xero", "Twilio"],
  },
  {
    number: "02",
    title: "Zoho Developer & Web Development: Team Lead",
    company: "BruntWork",
    location: "Remote (Australia)",
    duration: "JUN 2025 - JUN 2026",
    visibleBullets: [
      "Zoho architecture and web delivery for Australian buyers agencies.",
      "Defined modular workflows and integration standards.",
    ],
    moreBullets: [],
    tags: ["Zoho", "CRM", "Web Development", "Automation", "Integrations", "Workflows"],
  },
  {
    number: "03",
    title: "Senior Lead Developer",
    company: "OHO Solutions (One Hub Operations)",
    location: "Vyttila, Kochi, India",
    duration: "OCT 2022 - JUN 2025",
    visibleBullets: [
      "Automation with Deluge and webhooks across Zoho CRM, Creator, Desk and Analytics, plus Xero, SageX3 and MYOB integrations.",
      "Worked on 30+ client projects, 15+ team projects and 10+ large-scale solutions.",
    ],
    moreBullets: [
      "REST, SOAP and OAuth integrations across multiple platforms.",
      "Led a 4-person team and helped the company achieve Zoho Premium Partner status.",
      "Promoted from Zoho Developer to Senior Lead Developer in June 2023.",
    ],
    tags: ["Zoho", "Deluge", "REST", "SOAP", "OAuth", "Xero", "SageX3", "MYOB"],
  },
  {
    number: "04",
    title: "Cloud Support Engineer",
    company: "Wipro",
    location: "Kolkata, India",
    duration: "SEP 2021 - APR 2022",
    visibleBullets: [
      "8-month Work Integrated Learning Program covering cloud fundamentals and Java application support.",
    ],
    moreBullets: [],
    tags: ["Cloud", "Java", "Support", "WILP"],
  },
];

export default function Experience() {
  const [expandedRoles, setExpandedRoles] = useState<string[]>([]);

  const toggleRole = (number: string) => {
    setExpandedRoles((previous) =>
      previous.includes(number)
        ? previous.filter((item) => item !== number)
        : [...previous, number]
    );
  };

  return (
    <section
      id="experience"
      className="content-section experience-section"
      aria-labelledby="experience-title"
    >
      <div className="section-container">
        <div className="section-intro">
          <p className="section-eyebrow">03 · EXPERIENCE</p>

          <h2 id="experience-title">
            WHERE I&apos;VE
            <br />
            BUILT.
          </h2>
        </div>

        <div className="experience-list">
          {experiences.map((experience) => {
            const isExpanded = expandedRoles.includes(experience.number);
            const detailsId = `experience-details-${experience.number}`;
            const hasMore = experience.moreBullets.length > 0;

            return (
              <article className="experience-item" key={experience.number}>
                <div className="experience-meta">
                  <span>{experience.number}</span>
                  <span>PROFESSIONAL EXPERIENCE</span>
                </div>

                <div className="experience-main">
                  <h3>{experience.title}</h3>
                  <h4>{experience.company}</h4>
                  <p className="experience-location">{experience.location}</p>
                  <p className="experience-role">{experience.duration}</p>

                  <ul className="experience-bullets">
                    {experience.visibleBullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>

                  {hasMore && (
                    <div id={detailsId} className="experience-details" aria-hidden={!isExpanded} inert={!isExpanded || undefined}>
                      <ul className="experience-bullets">
                        {experience.moreBullets.map((bullet, i) => (
                          <li key={i}>{bullet}</li>
                        ))}
                      </ul>

                      <div className="experience-tags">
                        {experience.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {!hasMore && (
                    <div className="experience-tags">
                      {experience.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}

                  {hasMore && (
                    <button
                      type="button"
                      className="experience-toggle"
                      aria-expanded={isExpanded}
                      aria-controls={detailsId}
                      onClick={() => toggleRole(experience.number)}
                    >
                      {isExpanded ? "Show Less −" : "Read More +"}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
