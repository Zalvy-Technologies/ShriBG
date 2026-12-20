"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** One observer per rootMargin, shared by every Reveal on the current route. */
export function RevealController() {
  const pathname = usePathname();

  useEffect(() => {
    let disconnect = () => {
      // Assigned after idle initialization, if observers were created.
    };

    const initialize = () => {
      const elements = Array.from(
        document.querySelectorAll<HTMLElement>('[data-reveal="pending"]'),
      );
      if (elements.length === 0) return;

      const reduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || typeof IntersectionObserver === "undefined") {
        for (const element of elements) element.dataset.reveal = "in";
        return;
      }

      const observers = new Map<string, IntersectionObserver>();
      const observerFor = (rootMargin: string) => {
        const existing = observers.get(rootMargin);
        if (existing) return existing;

        const observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              const element = entry.target as HTMLElement;
              if (entry.isIntersecting) {
                element.dataset.reveal = "in";
                element.style.animationName = `shribhuti-${element.dataset.revealAnimation ?? "blur-in"}`;
                if (element.dataset.revealOnce !== "false") observer.unobserve(element);
              } else if (element.dataset.revealOnce === "false") {
                element.dataset.reveal = "out";
                element.style.animationName = "";
              }
            }
          },
          { threshold: 0.12, rootMargin },
        );
        observers.set(rootMargin, observer);
        return observer;
      };

      // Batch all layout reads before any DOM writes to prevent forced reflows.
      const viewportCutoff = window.innerHeight * 0.9;
      const initialStates = elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          element,
          initiallyVisible: rect.top < viewportCutoff && rect.bottom > 0,
        };
      });

      for (const { element, initiallyVisible } of initialStates) {
        if (initiallyVisible) {
          element.dataset.reveal = "in";
          element.style.animation = "none";
          continue;
        }
        element.dataset.reveal = "out";
        observerFor(element.dataset.revealRootMargin ?? "0px 0px -64px 0px").observe(element);
      }

      disconnect = () => {
        for (const observer of observers.values()) observer.disconnect();
      };
    };

    // Reveal setup touches dozens of elements and must not compete with LCP/TBT.
    const timer = setTimeout(() => {
      if ("requestIdleCallback" in window) {
        const idle = window.requestIdleCallback(initialize, { timeout: 2000 });
        disconnect = (() => {
          const prev = disconnect;
          return () => {
            window.cancelIdleCallback(idle);
            prev();
          };
        })();
      } else {
        initialize();
      }
    }, 1000);
    return () => {
      clearTimeout(timer);
      disconnect();
    };
  }, [pathname]);

  return null;
}
