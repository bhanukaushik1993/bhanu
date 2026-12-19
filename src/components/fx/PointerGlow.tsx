"use client";

import { useEffect, useRef } from "react";

/**
 * Tracks the pointer over the parent element and exposes its position as the
 * CSS variables --mx and --my (in px). Used for the hero glow and the logo-wall
 * spotlight. Does nothing on touch screens or when motion is reduced.
 */
export function PointerGlow({ as = "span" }: { as?: "span" | "li" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect();
        host.style.setProperty("--mx", `${e.clientX - r.left}px`);
        host.style.setProperty("--my", `${e.clientY - r.top}px`);
        host.dataset.glow = "on";
      });
    };
    const onLeave = () => {
      delete host.dataset.glow;
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return as === "li" ? (
    <li ref={ref as React.RefObject<HTMLLIElement>} hidden aria-hidden />
  ) : (
    <span ref={ref as React.RefObject<HTMLSpanElement>} hidden />
  );
}
