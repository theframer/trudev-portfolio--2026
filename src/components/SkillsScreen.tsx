"use client";

import { useRef, useState, type CSSProperties } from "react";
import { zoho } from "@/components/ZohoCloud";

// Skills from the resume, plus tools Dev asked to add.
const groups: [string, string[]][] = [
  ["Delivery", ["Engineering leadership", "Requirements analysis", "Solution design", "Release management", "Client onboarding"]],
  ["Full stack", ["TypeScript", "JavaScript", "Next.js", "React", "Node.js", "HTML", "CSS", "Prisma", "PostgreSQL", "Supabase", "Zoho Deluge"]],
  ["Architecture", ["SaaS", "CRM", "Database modeling", "RBAC", "OAuth 2.0", "Audit logging", "GitHub Actions", "Version control", "Vercel", "Microservices"]],
  ["AWS", ["Amazon SES", "AWS KMS (familiarity)"]],
  ["Integrations", ["REST APIs", "SOAP APIs", "SDKs", "Webhooks", "Xero", "MYOB", "Twilio", "Zoho Books"]],
  ["AI and automation", ["LLM orchestration", "Deterministic workflows", "MCP", "CI/CD", "Git", "n8n", "Vapi", "STT", "TTS", "Zoho Zia Agents", "Claude", "ChatGPT", "Google Antigravity"]],
  ["Zoho", zoho.map(([name]) => `Zoho ${name}`)],
];

export default function SkillsScreen() {
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef(0);
  const [query, setQuery] = useState("");
  const [closing, setClosing] = useState(false);
  // Phones show one category at a time instead of every skill at once.
  const [phone, setPhone] = useState(false);
  const [openGroup, setOpenGroup] = useState("");
  const q = query.trim().toLowerCase();
  const matches = (skill: string) => skill.toLowerCase().includes(q);
  const found = groups.some(([, skills]) => skills.some(matches));

  // Play the fly-out first, then close. The delay matches the CSS.
  const close = () => {
    if (closing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.current?.close();
      return;
    }
    setClosing(true);
    timer.current = window.setTimeout(() => dialog.current?.close(), 720);
  };

  return (
    <>
      <button type="button" className="skills-open" onClick={() => {
          setPhone(window.matchMedia("(max-width: 600px)").matches);
          dialog.current?.showModal();
        }}>
        Skills
      </button>
      <dialog
        ref={dialog}
        className={closing ? "skills-dialog is-closing" : "skills-dialog"}
        aria-label="Technical skills"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => {
          window.clearTimeout(timer.current);
          setClosing(false);
          setQuery("");
          setOpenGroup("");
        }}
      >
        <button type="button" className="skills-close" onClick={close}>
          Close
        </button>
        <div className="skills-board">
          <div className="skills-search">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the skill you need"
              aria-label="Search the skill you need"
            />
            <p role="status">
              {q && !found && (
                <>
                  Not listed here.{" "}
                  <a href="mailto:amaldevanil129@gmail.com?subject=Skill%20question">Ask me about it</a>
                </>
              )}
            </p>
          </div>
          {groups.map(([title, skills], g) => {
            const hits = skills.filter(matches).length;
            const shown = q ? hits > 0 : openGroup === title;
            return (
              <section
                key={title}
                className={`${shown ? "is-shown" : ""}${q && !hits ? " is-empty" : ""}`}
                style={{ "--g": g } as CSSProperties}
              >
                <h2>
                  {phone ? (
                    <button
                      type="button"
                      aria-expanded={shown}
                      onClick={() => setOpenGroup(openGroup === title ? "" : title)}
                    >
                      {title}
                      <small>{q ? hits : skills.length}</small>
                    </button>
                  ) : (
                    title
                  )}
                </h2>
                <ul>
                  {skills.map((skill, index) => (
                    <li
                      key={skill}
                      className={q ? (matches(skill) ? "is-match" : "is-faded") : undefined}
                      style={{ "--i": index } as CSSProperties}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </dialog>
    </>
  );
}
