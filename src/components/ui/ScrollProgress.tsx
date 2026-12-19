"use client";

import { useEffect, useRef } from "react";

/** Native, rAF-throttled scroll progress — zero hydration state update or initial layout read. */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (window.scrollY <= 0) {
          bar.style.transform = "scaleX(0)";
          return;
        }
        const available = document.documentElement.scrollHeight - window.innerHeight;
        const progress = available > 0 ? Math.min(window.scrollY / available, 1) : 0;
        bar.style.transform = `scaleX(${String(progress)})`;
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    if (window.scrollY > 0) update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden
      style={{ transform: "scaleX(0)" }}
      className="fixed top-0 right-0 left-0 z-[var(--z-header)] h-[2px] origin-left bg-gradient-to-r from-[rgb(var(--token-iris))] via-[rgb(var(--token-accent))] to-[rgb(var(--token-iris))] opacity-85"
    />
  );
}
