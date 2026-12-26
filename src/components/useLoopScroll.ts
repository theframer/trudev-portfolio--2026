import { useEffect, type RefObject } from "react";

// Auto-scrolls a list rendered twice, in an endless loop, and stays swipeable:
// touching, hovering or scrolling it pauses the motion for a moment.
export default function useLoopScroll(ref: RefObject<HTMLElement | null>, speed: number) {
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let position = box.scrollLeft;
    let held = false;
    let resumeAt = 0;
    let frame = 0;
    const later = () => (resumeAt = performance.now() + 2000);
    const hold = () => (held = true);
    const release = () => {
      held = false;
      later();
    };
    const mouse = (handler: () => void) => (event: PointerEvent) => {
      if (event.pointerType === "mouse") handler();
    };
    const enter = mouse(hold);
    const leave = mouse(release);
    const onScroll = () => {
      if (Math.abs(box.scrollLeft - position) <= 2) return;
      // Swiping back past the start continues from the second copy.
      if (box.scrollLeft <= 0) box.scrollLeft += box.scrollWidth / 2;
      position = box.scrollLeft;
      later();
    };
    const step = () => {
      if (!held && performance.now() > resumeAt) {
        position = (position + speed) % (box.scrollWidth / 2);
        box.scrollLeft = position;
      }
      frame = requestAnimationFrame(step);
    };

    box.addEventListener("scroll", onScroll, { passive: true });
    box.addEventListener("touchstart", hold, { passive: true });
    box.addEventListener("touchend", release);
    box.addEventListener("touchcancel", release);
    box.addEventListener("pointerenter", enter);
    box.addEventListener("pointerleave", leave);
    if (!still) frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      box.removeEventListener("scroll", onScroll);
      box.removeEventListener("touchstart", hold);
      box.removeEventListener("touchend", release);
      box.removeEventListener("touchcancel", release);
      box.removeEventListener("pointerenter", enter);
      box.removeEventListener("pointerleave", leave);
    };
  }, [ref, speed]);
}
