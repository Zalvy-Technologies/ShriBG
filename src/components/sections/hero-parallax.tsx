"use client";

import { useEffect } from "react";

/**
 * Passive scroll parallax driver for the hero section.
 * Keeps `Hero` itself a Server Component with zero client hydration weight,
 * and skips all layout reads/writes on initial mount when `scrollY === 0`.
 */
export function HeroParallax({ targetId }: { targetId: string }) {
  useEffect(() => {
    if (
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const section = document.getElementById(targetId);
    if (!section) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (window.scrollY <= 0) {
          section.style.removeProperty("--hero-content-y");
          section.style.removeProperty("--hero-plate-y");
          section.style.removeProperty("--hero-bg-opacity");
          return;
        }
        const rect = section.getBoundingClientRect();
        const distance = Math.max(section.offsetHeight, 1);
        const progress = Math.min(Math.max(-rect.top / distance, 0), 1);
        section.style.setProperty("--hero-content-y", `${String(progress * 36)}px`);
        section.style.setProperty("--hero-plate-y", `${String(progress * 64)}px`);
        section.style.setProperty("--hero-bg-opacity", String(1 - Math.min(progress / 0.7, 1)));
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    if (window.scrollY > 0) update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, [targetId]);

  return null;
}
