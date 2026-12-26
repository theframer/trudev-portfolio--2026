"use client";

import { useEffect, useRef, type CSSProperties } from "react";

// Product name and its logo file in public/zoho.
export const zoho = [
  ["One", "zohoone.svg"],
  ["CRM", "zohocrm.svg"], ["Creator", "creator.svg"], ["Books", "books-dark.svg"],
  ["Desk", "desk.svg"], ["Analytics", "analytics.svg"], ["Catalyst", "catalyst-dark.svg"],
  ["Vertical Studio", "verticalstudio.svg"], ["Zia Agents", "zia-dark.svg"],
  ["Landing Page", "landingpage.svg"], ["MCP", "mcp.png"], ["Projects", "projects-dark.svg"],
  ["Sign", "sign-dark.svg"], ["Bookings", "bookings-dark.svg"], ["Meetings", "meeting-dark.svg"],
  ["Social", "social.svg"], ["Marketing Automation", "marketingautomation-dark.svg"],
];

// Phones only: the logos drift freely, as if weightless. They ignore touch, so scrolling
// is never interrupted. Wider screens keep the gently swaying grid.
// All forces are soft and scaled by frame time, so nothing snaps or jerks.
function useZeroGravity(ref: React.RefObject<HTMLUListElement | null>) {
  useEffect(() => {
    const list = ref.current;
    const phone = window.matchMedia("(max-width: 600px) and (prefers-reduced-motion: no-preference)");
    if (!list) return;
    let stop = () => {};

    const start = () => {
      stop();
      if (!phone.matches) return;
      list.classList.add("is-floating");
      const items = Array.from(list.children) as HTMLElement[];
      const bodies = items.map((item, i) => {
        const w = item.offsetWidth;
        const h = item.offsetHeight;
        return {
          item,
          w,
          h,
          // Loose, staggered starting places over three columns.
          x: ((i % 3) * (list.clientWidth - w)) / 2,
          y: (i / items.length) * (list.clientHeight - h),
          vx: 0,
          vy: 0,
          turn: 0,
          phase: i * 2.4, // each one wanders its own way
        };
      });

      let before = performance.now();
      let frame = requestAnimationFrame(function step(now) {
        const dt = Math.min(Math.max(now - before, 0) / 16.7, 2);
        before = now;
        const width = list.clientWidth;
        const height = list.clientHeight;
        bodies.forEach((a, i) => {
          a.vx += Math.cos(now / 2600 + a.phase) * 0.006 * dt;
          a.vy += Math.sin(now / 3100 + a.phase) * 0.006 * dt;
          // Overlapping logos ease apart, the deeper the overlap the firmer.
          for (const b of bodies.slice(i + 1)) {
            const dx = b.x + b.w / 2 - (a.x + a.w / 2);
            const dy = b.y + b.h / 2 - (a.y + a.h / 2);
            // The 8px keeps a sliver of air between neighbours.
            const overlap = Math.min((a.w + b.w) / 2 + 8 - Math.abs(dx), (a.h + b.h) / 2 + 2 - Math.abs(dy));
            if (overlap <= 0) continue;
            const distance = Math.hypot(dx, dy) || 1;
            // Zoho One (the first) stays put in the middle, so it pushes harder.
            const force = overlap * 0.012 * dt;
            a.vx -= (dx / distance) * force;
            a.vy -= (dy / distance) * force;
            b.vx += (dx / distance) * force;
            b.vy += (dy / distance) * force;
          }
          if (i === 0) {
            a.x = (width - a.w) / 2;
            a.y = (height - a.h) / 2;
            a.item.style.translate = `${a.x}px ${a.y}px`;
            return;
          }
          // A gentle pull inwards packs the logos around the big one.
          a.vx += (width / 2 - (a.x + a.w / 2)) * 0.00002 * dt;
          a.vy += (height / 2 - (a.y + a.h / 2)) * 0.00002 * dt;
          // Soft walls: a logo slows and turns back instead of bouncing.
          a.vx += (Math.max(-a.x, 0) - Math.max(a.x - (width - a.w), 0)) * 0.012 * dt;
          a.vy += (Math.max(-a.y, 0) - Math.max(a.y - (height - a.h), 0)) * 0.012 * dt;
          const drag = 0.965 ** dt;
          a.vx = Math.max(-7, Math.min(7, a.vx * drag));
          a.vy = Math.max(-7, Math.min(7, a.vy * drag));
          a.x += a.vx * dt;
          a.y += a.vy * dt;
          // Never let a logo be cut off by the edge.
          a.x = Math.min(Math.max(a.x, 0), width - a.w);
          a.y = Math.min(Math.max(a.y, 0), height - a.h);
          a.turn += (Math.max(-12, Math.min(12, a.vx * 4)) - a.turn) * 0.06 * dt;
          a.item.style.translate = `${a.x}px ${a.y}px`;
          a.item.style.rotate = `${a.turn}deg`;
        });
        frame = requestAnimationFrame(step);
      });
      stop = () => {
        cancelAnimationFrame(frame);
        list.classList.remove("is-floating");
        items.forEach((item) => {
          item.style.translate = "";
          item.style.rotate = "";
        });
        stop = () => {};
      };
    };

    start();
    phone.addEventListener("change", start);
    return () => {
      phone.removeEventListener("change", start);
      stop();
    };
  }, [ref]);
}

export default function ZohoCloud() {
  const list = useRef<HTMLUListElement>(null);
  useZeroGravity(list);

  return (
    <ul ref={list} className="toolkit" aria-label="Zoho products I work with">
      {zoho.map(([name, file], index) => (
        <li key={name} style={{ "--i": index } as CSSProperties}>
          {/* Plain img: static export, and these are small files. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/zoho/${file}`} alt={`Zoho ${name}`} loading="lazy" draggable={false} />
        </li>
      ))}
    </ul>
  );
}
