"use client";

import { useEffect, useRef } from "react";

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

const GRAVITY = 1400; // px/s²
// Desktop homes on a 6 × 4 grid: the corners stay empty and Zoho One holds the middle four.
const WIDE: [number, number][] = [
  [1, 0], [2, 0], [3, 0], [4, 0], [0, 1], [1, 1], [4, 1], [5, 1],
  [0, 2], [1, 2], [4, 2], [5, 2], [1, 3], [2, 3], [3, 3], [4, 3],
];

// The logos fall in like rain: gravity against air drag, one small bounce, then a slow float.
function useRain(ref: React.RefObject<HTMLUListElement | null>) {
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(list.children) as HTMLElement[];

    const bodies = items.map((item, i) => ({
      item,
      w: 0, h: 0, hx: 0, hy: 0, x: 0, y: 0, vx: 0, vy: 0, from: 0,
      // Scattered order, so neighbours never fall together. Zoho One arrives last.
      delay: i === 0 ? 1.5 : ((i * 7) % 17) * 0.09,
      // Smaller drops have a lower top speed, which gives the shower some depth.
      top: i === 0 ? 1300 : 750 + ((i * 5) % 7) * 70,
      phase: i * 2.4,
      bounced: false,
      landed: 0,
      squash: 0,
    }));

    const place = () => {
      const width = list.clientWidth;
      const height = list.clientHeight;
      const phone = width < 600;
      bodies.forEach((body, i) => {
        body.w = body.item.offsetWidth;
        body.h = body.item.offsetHeight;
        let column = 2.5;
        let row = 1.5;
        if (i > 0 && !phone) [column, row] = WIDE[i - 1];
        // Phones: three columns and seven rows, the middle row kept for Zoho One.
        if (phone) [column, row] = i === 0 ? [1, 3] : [(i - 1) % 3, Math.floor((i - 1) / 3) + (i > 9 ? 1 : 0)];
        const columns = phone ? 3 : 6;
        const rows = phone ? 7 : 4;
        // A few pixels off the grid, so it reads as fallen and not typeset.
        const jitter = i === 0 ? 0 : Math.sin(i * 12.9) * (phone ? 3 : 10);
        body.hx = ((column + 0.5) * width) / columns - body.w / 2 + (phone ? 0 : jitter);
        body.hy = ((row + 0.5) * height) / rows - body.h / 2 + (phone ? 0 : jitter);
      });
    };

    const draw = (body: (typeof bodies)[number], air: number) => {
      const style = body.item.style;
      style.translate = `${body.x}px ${body.y}px`;
      // Faint and soft high up, sharp by the time it lands.
      style.opacity = String(1 - air * 0.85);
      style.filter = air > 0.01 ? `blur(${(air * 7).toFixed(1)}px)` : "";
      style.scale = `${1 + body.squash * 0.1} ${1 - body.squash * 0.16}`;
      style.rotate = `${Math.max(-8, Math.min(8, body.vx * 0.25))}deg`;
    };

    place();
    const above = list.getBoundingClientRect().top + window.scrollY;
    bodies.forEach((body) => {
      body.x = body.hx;
      body.from = -above - body.h - 40; // just off the top of the page
      body.y = still ? body.hy : body.from;
      draw(body, still ? 0 : 1);
    });

    const resize = () => {
      place();
      if (still) bodies.forEach((body) => { body.x = body.hx; body.y = body.hy; draw(body, 0); });
    };
    window.addEventListener("resize", resize);

    let frame = 0;
    let clock = 0;
    let before = 0;
    const step = (now: number) => {
      // Capped, so a slow frame or a hidden tab never teleports a logo.
      const dt = before ? Math.min((now - before) / 1000, 1 / 30) : 0;
      before = now;
      clock += dt;
      bodies.forEach((a, i) => {
        if (clock < a.delay) return;
        // Logos that brush past each other ease apart.
        for (const b of bodies.slice(i + 1)) {
          if (clock < b.delay) continue;
          const dx = b.x + b.w / 2 - (a.x + a.w / 2);
          const dy = b.y + b.h / 2 - (a.y + a.h / 2);
          const overlap = Math.min((a.w + b.w) / 2 - Math.abs(dx), (a.h + b.h) / 2 - Math.abs(dy));
          if (overlap <= 0) continue;
          const push = (Math.sign(dx) || 1) * overlap * 4 * dt;
          a.vx -= push;
          b.vx += push;
        }
        if (!a.landed) {
          // Falling: drag grows with the square of the speed, like a real drop.
          a.vy += GRAVITY * (1 - Math.sign(a.vy) * (a.vy / a.top) ** 2) * dt;
          a.vx += ((a.hx - a.x) * 8 - a.vx * 4) * dt;
          a.y += a.vy * dt;
          if (a.y >= a.hy && a.vy > 0) {
            a.y = a.hy;
            a.squash = Math.min(a.vy / 900, 1);
            if (a.bounced) a.landed = clock;
            a.vy *= a.bounced ? -0.1 : -0.2;
            a.bounced = true;
          }
        } else {
          // Floating: a soft spring around home, with a slow wander that fades in.
          const drift = Math.min((clock - a.landed) / 2, 1);
          const tx = a.hx + Math.cos(clock * 0.7 + a.phase) * 6 * drift;
          const ty = a.hy + Math.sin(clock * 0.9 + a.phase) * (list.clientWidth < 600 ? 4 : 9) * drift;
          a.vx += ((tx - a.x) * 6 - a.vx * 3) * dt;
          a.vy += ((ty - a.y) * 6 - a.vy * 3) * dt;
          a.y += a.vy * dt;
        }
        a.x += a.vx * dt;
        a.squash *= 0.001 ** dt;
        const air = a.bounced ? 0 : Math.max(0, Math.min(1, (a.hy - a.y) / (a.hy - a.from)));
        draw(a, air);
      });
      frame = requestAnimationFrame(step);
    };
    if (!still) frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [ref]);
}

export default function ZohoCloud() {
  const list = useRef<HTMLUListElement>(null);
  useRain(list);

  return (
    <ul ref={list} className="toolkit" aria-label="Zoho products I work with">
      {zoho.map(([name, file]) => (
        <li key={name}>
          {/* Plain img: static export, and these are small files. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/zoho/${file}`} alt={`Zoho ${name}`} draggable={false} />
        </li>
      ))}
    </ul>
  );
}
