"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Gentle inertia scrolling on desktop. Off for touch devices (Lenis default),
 * for reduced motion, and inside dialogs so the lead form scrolls normally.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      lerp: 0.12,
      anchors: { offset: -64 },
      prevent: (node) => !!node.closest("dialog, [data-lenis-prevent]"),
    });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onDialog = () => {
      if (document.querySelector("dialog[open]")) lenis.stop();
      else lenis.start();
    };
    const mo = new MutationObserver(onDialog);
    mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      lenis.destroy();
    };
  }, []);
  return null;
}
