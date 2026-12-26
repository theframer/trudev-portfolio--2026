"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const [isHovering, setIsHovering] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);

  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // A modal dialog sits above every z-index, so the dot is a popover, re-shown to stay on top.
    let above: Element | null = null;
    dot.current?.showPopover?.();

    function handleMouseMove(event: MouseEvent) {
      const dialog = document.querySelector("dialog[open]");
      if (dialog !== above) {
        above = dialog;
        dot.current?.hidePopover?.();
        dot.current?.showPopover?.();
      }
      setHasMoved(true);
      setPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const target = event.target as HTMLElement;

      setIsHovering(
        Boolean(target.closest("a, button, input, textarea, select"))
      );
    }

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={dot}
      popover="manual"
      className={`custom-cursor ${
        hasMoved ? "custom-cursor-visible" : ""
      } ${
        isHovering ? "custom-cursor-hover" : ""
      }`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      aria-hidden="true"
    />
  );
}
