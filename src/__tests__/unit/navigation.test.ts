import { readdirSync } from "node:fs";
import { join, sep } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import nextConfig from "../../../next.config";
import { footerNav, megaNav, navCtas, navRoutes } from "@/config/navigation";

/**
 * Navigation invariant — the rule documented at the top of
 * `src/config/navigation.ts`: every label maps to a real, indexable route,
 * and nothing in the navigation may point at a redirect.
 *
 * These tests turn that prose rule into a gate, so a future label cannot be
 * added against a retired route (e.g. `/solutions`, `/careers`) without the
 * suite failing.
 */

interface NavLink {
  label: string;
  href: string;
  origin: string;
}

/** Every link the site renders from `navigation.ts` (header + drawer + footer). */
function collectLinks(): NavLink[] {
  const links: NavLink[] = [];
  for (const entry of megaNav) {
    links.push({ label: entry.label, href: entry.href, origin: `megaNav[${entry.label}]` });
    for (const group of entry.groups) {
      for (const item of group.items) {
        links.push({
          label: item.label,
          href: item.href,
          origin: `megaNav[${entry.label} > ${group.label}]`,
        });
      }
    }
  }
  for (const route of navRoutes) {
    links.push({ label: route.label, href: route.href, origin: "navRoutes" });
  }
  for (const cta of navCtas) {
    links.push({ label: cta.label, href: cta.href, origin: "navCtas" });
  }
  for (const group of footerNav) {
    for (const item of group.items) {
      links.push({ label: item.label, href: item.href, origin: `footerNav[${group.label}]` });
    }
  }
  return links;
}

/** Static routes as built: every `page.tsx` under `src/app`, minus route groups. */
function collectRoutes(): Set<string> {
  const appRoot = fileURLToPath(new URL("../../app", import.meta.url));
  const routes = new Set<string>();

  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (entry.name !== "page.tsx") continue;
      const segments = full
        .slice(appRoot.length)
        .split(sep)
        .filter((segment) => segment && segment !== "page.tsx" && !segment.startsWith("("));
      routes.add(`/${segments.join("/")}`);
    }
  };

  walk(appRoot);
  return routes;
}

/** Match a Next.js redirect `source` pattern (`:path*`, `:path+`) against a href. */
function sourceMatches(source: string, href: string): boolean {
  let pattern = "";
  let i = 0;
  while (i < source.length) {
    if (source.charAt(i) === ":") {
      const match = /^:([A-Za-z0-9_]+)([*+?]?)/.exec(source.slice(i));
      if (match) {
        const modifier = match[2];
        pattern += modifier === "*" ? ".*" : modifier === "+" ? ".+" : "[^/]+";
        i += match[0].length;
        continue;
      }
    }
    pattern += source.charAt(i).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    i += 1;
  }
  return new RegExp(`^${pattern}$`).test(href);
}

const links = collectLinks();
const routes = collectRoutes();

describe("navigation invariant", () => {
  it("collects a complete link inventory", () => {
    expect(megaNav.length).toBeGreaterThan(0);
    expect(navRoutes.length).toBeGreaterThanOrEqual(5);
    expect(navCtas.length).toBeGreaterThan(0);
    expect(footerNav.length).toBeGreaterThanOrEqual(4);
    expect(links.length).toBeGreaterThanOrEqual(20);
    expect(routes.size).toBeGreaterThanOrEqual(15);
    expect(routes.has("/")).toBe(true);
  });

  it("every label and href is well-formed and stays on public routes", () => {
    for (const link of links) {
      const where = `${link.origin} → "${link.label}"`;
      expect(link.label.trim().length, where).toBeGreaterThan(0);
      expect(link.href.startsWith("/"), where).toBe(true);
      expect(link.href === "/" || !link.href.endsWith("/"), where).toBe(true);
      expect(link.href, where).toMatch(/^[a-z0-9\-/]*$/);
      expect(link.href.includes("//"), where).toBe(false);
      expect(link.href.startsWith("/admin"), where).toBe(false);
      expect(link.href.startsWith("/api"), where).toBe(false);
    }
  });

  it("every href resolves to a route that exists in src/app", () => {
    const dynamic = [...routes].filter((route) => route.includes("["));
    for (const link of links) {
      const where = `${link.origin} → ${link.href}`;
      const staticHit = routes.has(link.href);
      const dynamicHit = dynamic.some((route) =>
        new RegExp(`^${route.replace(/\[[^\]]+\]/g, "[^/]+")}$`).test(link.href),
      );
      expect(staticHit || dynamicHit, `no route exists for ${where}`).toBe(true);
    }
  });

  it("no href points at a redirect (labels never land on a 301)", async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    expect(redirects.length).toBeGreaterThan(10);
    for (const link of links) {
      const hit = redirects.find((redirect) => sourceMatches(redirect.source, link.href));
      const where = hit
        ? `${link.origin} → ${link.href} would 301 to ${hit.destination}`
        : `${link.origin} → ${link.href}`;
      expect(hit, where).toBeUndefined();
    }
  });

  it("labels and hrefs are unique within each navigation list", () => {
    expect(new Set(navRoutes.map((route) => route.href)).size).toBe(navRoutes.length);
    expect(new Set(navRoutes.map((route) => route.label)).size).toBe(navRoutes.length);

    for (const entry of megaNav) {
      const items = entry.groups.flatMap((group) => group.items);
      expect(new Set(items.map((item) => item.href)).size, `${entry.label} hrefs`).toBe(
        items.length,
      );
    }

    for (const group of footerNav) {
      expect(new Set(group.items.map((item) => item.href)).size, `${group.label} hrefs`).toBe(
        group.items.length,
      );
      expect(new Set(group.items.map((item) => item.label)).size, `${group.label} labels`).toBe(
        group.items.length,
      );
    }

    const footerLabels = footerNav.flatMap((group) => group.items.map((item) => item.label));
    expect(new Set(footerLabels).size).toBe(footerLabels.length);
  });

  it("every primary-nav destination is also reachable from the footer", () => {
    const footerHrefs = new Set(footerNav.flatMap((group) => group.items.map((item) => item.href)));
    const megaHrefs = new Set(
      megaNav.flatMap((entry) => [
        entry.href,
        ...entry.groups.flatMap((group) => group.items.map((item) => item.href)),
      ]),
    );
    for (const route of navRoutes) {
      expect(footerHrefs.has(route.href), `${route.label} missing from footer`).toBe(true);
    }
    for (const href of megaHrefs) {
      expect(footerHrefs.has(href), `mega destination ${href} missing from footer`).toBe(true);
    }
  });
});
