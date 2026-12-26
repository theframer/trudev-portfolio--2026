"use client";

import { useEffect, useRef } from "react";

// Writes scroll progress into CSS variables; all animation lives in globals.css.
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

  useEffect(() => {
    const scenes = document.querySelectorAll<HTMLElement>("[data-scene]");
    // Scenes only: a variable on the root would restyle the whole page on every scroll.
    const update = () => {
      scenes.forEach((scene) => {
        const { top, height } = scene.getBoundingClientRect();
        // Measure against the pinned screen, not window.innerHeight: a phone's address bar
        // changes innerHeight mid-scroll, so progress would drift and skip steps.
        const pin = scene.querySelector<HTMLElement>(".scene-pin")?.offsetHeight ?? window.innerHeight;
        const progress = -top / Math.max(1, height - pin);
        scene.style.setProperty("--p", Math.min(1, Math.max(0, progress)).toFixed(3));
      });
    };
    // The width each dot grows to when it turns into its word.
    const widths = () =>
      document.querySelectorAll<HTMLElement>("[data-word]").forEach((word) => {
        word.parentElement?.style.setProperty("--w", `${word.offsetWidth}px`);
      });
    // How far each [data-lift] element sits above the middle of its pinned screen.
    const measure = () =>
      document.querySelectorAll<HTMLElement>("[data-lift]").forEach((el) => {
        const lift = (el.parentElement?.clientHeight ?? 0) / 2 - el.offsetTop - el.offsetHeight / 2;
        el.style.setProperty("--lift", `${lift}px`);
      });
    update();
    measure();
    widths();
    document.fonts.ready.then(() => {
      measure();
      widths();
    });
    window.addEventListener("resize", widths);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("resize", measure);
      window.removeEventListener("resize", widths);
    };
  }, []);

  return (
    <canvas ref={sea} className="sea" aria-hidden="true" />
  );
}
