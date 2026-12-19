"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { csrfHeaders } from "@/lib/security/csrf-client";

/**
 * `PageAnalytics` — the client half of the first-party measurement pipe.
 *
 * Cookieless by construction: every payload is `{ type, path, label? }` —
 * no identifiers, no referrers, nothing that requires consent. Two feeds:
 *
 *  1. **Pageview** on every pathname change (SPA navigations included), which
 *     supplies the denominator for route-level experiments (playbook §3).
 *  2. **Named events** via `data-analytics-event="…"` on any element — the
 *     delegated listener catches clicks anywhere in the document, so
 *     instrumenting a CTA is one attribute, not one component rewrite.
 *     Each (path, label) pair fires once per page view: a visitor who clicks
 *     three mid-page CTAs counts once, not three times.
 *
 * Transport is `fetch` with `keepalive` (unload-safe like `sendBeacon`, but
 * able to carry the `x-csrf-token` header the proxy requires). Failures are
 * swallowed — measurement never disturbs the measured.
 */
function send(type: "pageview" | "event", path: string, label?: string): void {
  if (typeof fetch === "undefined") return;
  void fetch("/api/analytics", {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "application/json", ...csrfHeaders() },
    body: JSON.stringify(label ? { type, path, label } : { type, path }),
  }).catch(() => undefined);
}

export function PageAnalytics() {
  const pathname = usePathname();
  const seen = useRef<Set<string>>(new Set());

  // 1. Pageview — one per route, re-sent after SPA navigation (deferred off hydration).
  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const idle = window.requestIdleCallback(() => {
        send("pageview", pathname);
      }, { timeout: 2000 });
      return () => {
        window.cancelIdleCallback(idle);
      };
    }
    const timer = setTimeout(() => {
      send("pageview", pathname);
    }, 300);
    return () => {
      clearTimeout(timer);
    };
  }, [pathname]);

  // 2. Delegated named events (`data-analytics-event`), once per pair.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>("[data-analytics-event]");
      const label = target?.dataset.analyticsEvent;
      if (!label) return;

      const key = `${pathname}:${label}`;
      if (seen.current.has(key)) return;
      seen.current.add(key);
      send("event", pathname, label);
    };

    document.addEventListener("click", onClick, { capture: true, passive: true });
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, [pathname]);

  return null;
}
