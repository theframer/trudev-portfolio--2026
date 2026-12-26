"use client";

import { useRef } from "react";
import useLoopScroll from "@/components/useLoopScroll";

const certificates = [
  ["Zoho CRM Administrator, certified 2023", "Credential ID: bck3BiC3um"],
  ["Generative AI Mastermind", "Outskill"],
  ["Node.js Essential Training", "LinkedIn Learning"],
  ["Agile Foundations", "LinkedIn Learning"],
  ["Six Sigma Foundations", "LinkedIn Learning"],
];

export default function Certificates() {
  const row = useRef<HTMLUListElement>(null);
  useLoopScroll(row, 0.6);

  const move = (direction: number) => {
    const list = row.current;
    if (!list) return;
    if (direction < 0 && list.scrollLeft < list.clientWidth) list.scrollLeft += list.scrollWidth / 2;
    list.scrollBy({ left: direction * 316, behavior: "smooth" });
  };

  return (
    <div className="certs">
      <ul ref={row} tabIndex={0} aria-label="Certificates">
        {[false, true].flatMap((copy) =>
          certificates.map(([name, by]) => (
            <li key={`${name}${copy}`} className={name.startsWith("Zoho") ? "is-main" : undefined} aria-hidden={copy || undefined}>
              <h3>{name}</h3>
              <p>{by}</p>
            </li>
          )),
        )}
      </ul>
      <button type="button" onClick={() => move(-1)} aria-label="Previous certificates">
        &#8249;
      </button>
      <button type="button" onClick={() => move(1)} aria-label="More certificates">
        &#8250;
      </button>
    </div>
  );
}
