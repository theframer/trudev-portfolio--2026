"use client";

import { useRef } from "react";
import useLoopScroll from "@/components/useLoopScroll";

const tools = [
  "Next.js", "React", "JavaScript", "TypeScript", "PostgreSQL", "Prisma", "Neon DB", "Supabase",
  "Vercel", "CI/CD", "Analytics", "AWS", "Twilio", "Xero", "MYOB", "Zoho", "Deluge", "n8n",
  "VAPI", "MCP", "OAuth 2.0", "Webhooks", "Claude", "ChatGPT", "Google Antigravity",
];

export default function Ribbon() {
  const box = useRef<HTMLDivElement>(null);
  useLoopScroll(box, 0.8);

  return (
    <div className="ribbon" ref={box}>
      {[false, true].map((copy) => (
        <ul
          key={String(copy)}
          aria-label={copy ? undefined : "Tools and platforms I work with"}
          aria-hidden={copy || undefined}
        >
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      ))}
    </div>
  );
}
