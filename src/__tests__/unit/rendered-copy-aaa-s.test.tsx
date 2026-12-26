// @vitest-environment jsdom
/**
 * "AaaS" guard — rendered output.
 *
 * Fails on any occurrence of the ambiguous "AaaS" abbreviation in the visible
 * text of key public surfaces. The full names (AI-as-a-Service,
 * Automation-as-a-Service) are the only allowed spellings — in copy, metadata,
 * alt text, JSON-LD, and rendered output.
 */
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";

import HomePage from "@/app/(marketing)/page";
import AboutPage from "@/app/(marketing)/about/page";
import CompaniesPage from "@/app/(marketing)/companies/page";
import TechnologyPage from "@/app/(marketing)/technology/page";
import AiConsultingPage from "@/app/(marketing)/technology/ai-consulting/page";

/** `Reveal` observes its element with IntersectionObserver; jsdom ships none. */
class StubIntersectionObserver implements IntersectionObserver {
  readonly root: Element | null = null;
  readonly rootMargin: string = "";
  readonly thresholds: readonly number[] = [];
  constructor(private readonly callback: IntersectionObserverCallback) {}
  observe(target: Element): void {
    this.callback(
      [{ isIntersecting: true, target } as unknown as IntersectionObserverEntry],
      this,
    );
  }
  unobserve(): void {
    /* no bookkeeping needed by the stub */
  }
  disconnect(): void {
    /* no bookkeeping needed by the stub */
  }
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

if (typeof globalThis.IntersectionObserver !== "function") {
  globalThis.IntersectionObserver = StubIntersectionObserver;
}

/** Collapsed visible text of a rendered surface. */
function renderedText(node: ReactElement): string {
  const { container } = render(node);
  return container.textContent.replace(/\s+/g, " ");
}

const SURFACES: [string, () => ReactElement][] = [
  ["/companies", () => <CompaniesPage />],
  ["/technology", () => <TechnologyPage />],
  ["/technology/ai-consulting", () => <AiConsultingPage />],
];

describe("rendered output contains no 'AaaS'", () => {
  it.each(SURFACES)("%s renders no ambiguous AaaS abbreviation", (_path, makeSurface) => {
    const text = renderedText(makeSurface());
    expect(text).not.toMatch(/AaaS/);
  });
});

const FIXED_COUNT_SURFACES: [string, () => ReactElement][] = [
  ["/", () => <HomePage />],
  ["/about", () => <AboutPage />],
  ["/companies", () => <CompaniesPage />],
  ["/technology", () => <TechnologyPage />],
];

const FORBIDDEN_PHRASES = [
  "four divisions",
  "Four divisions",
  "four disciplines",
  "Four disciplines",
  "How many divisions",
];

describe("rendered output contains no fixed division counts", () => {
  it.each(FIXED_COUNT_SURFACES)(
    "%s renders no fixed division count phrases",
    (_path, makeSurface) => {
      const text = renderedText(makeSurface());
      for (const phrase of FORBIDDEN_PHRASES) {
        expect(text).not.toContain(phrase);
      }
    },
  );
});
