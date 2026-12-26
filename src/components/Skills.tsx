"use client";

import { useState } from "react";

const skillGroups = [
  ["FORWARD DEPLOYED", "Requirements Analysis", "Solution Design", "Client Onboarding", "Product Demos", "Release Management", "Business Process Design"],
  ["SOLUTION ARCHITECTURE", "Multi-Tenant SaaS", "Database per Tenant", "Database Modeling", "RBAC", "OAuth 2.0", "Better Auth", "TOTP 2FA", "AES-256-GCM", "Audit Logging"],
  ["FULL STACK", "TypeScript", "Next.js", "React", "Node.js", "PostgreSQL", "JavaScript", "Prisma", "HTML5", "CSS3", "SQL", "Python (basic)"],
  ["ZOHO", "CRM", "Deluge", "Creator", "Catalyst", "Vertical Studio", "Books", "Desk", "Analytics", "Forms", "Meeting", "Bookings", "Social", "LeadChain", "Client Scripts", "Marketing Automation"],
  ["AI SOLUTIONS", "MCP", "Zoho Zia Agents", "VAPI", "n8n", "LLM Orchestration", "Claude Code", "Google Antigravity", "LM Studio"],
  ["INTEGRATIONS", "REST", "SOAP", "Webhooks", "Xero", "Twilio", "MYOB", "Sage X3", "Amazon SES", "Postman"],
  ["DELIVERY TOOLS", "Git", "GitHub", "GitHub Actions CI", "Vercel", "pnpm Monorepo", "Turborepo", "VS Code"],
].map(([title, ...skills], index) => ({
  number: String(index + 1).padStart(2, "0"),
  title,
  skills,
}));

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

          <h2 id="skills-title">SKILLS</h2>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => {
            const isExpanded = expandedGroups.includes(group.number);
            const visibleSkills = isExpanded
              ? group.skills
              : group.skills.slice(0, 5);

            return (
              <article className="skill-group" key={group.number}>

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
                    {isExpanded ? "Show less" : "Show all skills"}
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
