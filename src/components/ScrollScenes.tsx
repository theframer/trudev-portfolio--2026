"use client";

import { useEffect, useRef } from "react";

// The background dots.
export default function ScrollScenes() {
  const sea = useRef<HTMLCanvasElement>(null);

  // Background: a sheet of dots that rolls slowly, like a blanket or a calm sea.
  useEffect(() => {
    const canvas = sea.current;
    const ink = canvas?.getContext("2d");
    if (!canvas || !ink) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const size = () => {
      // A phone's address bar resizes the window mid-scroll: clearing the canvas then would flash.
      if (canvas.width !== window.innerWidth || canvas.height < window.innerHeight) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      if (still) draw(0);
    };
    const draw = (time: number) => {
      const t = time / 1600;
      ink.clearRect(0, 0, canvas.width, canvas.height);
      ink.fillStyle = document.documentElement.dataset.theme === "light" ? "#000" : "#fff";
      for (let y = 0; y < canvas.height + 32; y += 28) {
        for (let x = 0; x < canvas.width + 32; x += 28) {
          const wave = Math.sin(x / 140 + y / 220 - t) + Math.sin(x / 320 - y / 160 + t * 0.7);
          ink.globalAlpha = 0.07 + (wave + 2) * 0.05;
          ink.fillRect(x, y + wave * 9, 2, 2);
        }
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    window.addEventListener("resize", size);
    const theme = new MutationObserver(size);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    size();
    if (!still) frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", size);
      theme.disconnect();
    };
  }, []);

  return (
    <canvas ref={sea} className="sea" aria-hidden="true" />
  );
}
