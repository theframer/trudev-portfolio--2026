"use client";

import { useState } from "react";

const experiences = [
  {
    number: "01",
    title: "Technical Team Lead & Solutions Architect",
    company: "Agent Time",
    location: "Remote (Australia)",
    duration: "JUN 2026 to JAN 2027",
    visibleBullets: [
      "Started as my BruntWork client, then hired me directly. I lead a team of 4: setting priorities, assigning tasks, reviewing pull requests and managing releases.",
      "Built a standalone multi-tenant CRM (Next.js, TypeScript, Prisma, Neon PostgreSQL) with a separate database per agency, role-based access and audit logging.",
    ],
    moreBullets: [
      "Built and sold a vertical CRM for buyers agencies on Zoho Vertical Studio and onboarded all six initial agencies.",
      "Built a contract workflow that cut estimated preparation time from about 10 minutes to about one.",
      "Architected Agent Time OS, a credit-metered AI agent product.",
      "Built three property data widgets on Zoho Catalyst, plus Xero, Zoho Books, Twilio and Amazon SES integrations.",
      "Led demos and webinars, including email campaigns and prospect follow-up.",
    ],
    tags: ["Next.js", "TypeScript", "Prisma", "Neon", "Zoho", "Xero", "Twilio", "VAPI"],
  },
  {
    number: "02",
    title: "Zoho Developer & Web Development: Team Lead",
    company: "BruntWork",
    location: "Remote (Australia)",
    duration: "JUN 2025 to JUN 2026",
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
    duration: "OCT 2022 to JUN 2025",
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
    duration: "SEP 2021 to APR 2022",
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

          <h2 id="experience-title">EXPERIENCE</h2>
        </div>

        <div className="experience-list">
          {experiences.map((experience) => {
            const isExpanded = expandedRoles.includes(experience.number);
            const detailsId = `experience-details-${experience.number}`;
            const hasMore = experience.moreBullets.length > 0;

            return (
              <article className="experience-item" key={experience.number}>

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
                      {isExpanded ? "Read less" : "Read more"}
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
