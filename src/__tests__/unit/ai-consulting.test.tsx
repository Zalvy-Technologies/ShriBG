// @vitest-environment jsdom
/**
 * Honesty gate for the AI Consulting entry service (`/technology/ai-consulting`).
 *
 * Fails the build if the new page's source or rendered output contains banned hype or
 * claim language: a guarantee, a percentage figure, ROI, the ambiguous "AaaS"
 * abbreviation, a fixed division count ("four divisions"), competitor-ish names
 * ("Realty", "Commerce", "Industries", "Industrial Platform"), or a response-time
 * promise ("within one business day").
 *
 * Case studies are banned as positive claims. The section "Where AI often helps" is
 * required to carry the illustrative disclaimer "Illustrative examples. Not client
 * case studies." (section 3) — that negated label is the illustrative labeling
 * required by section 6, not a case-study claim, so it is the one permitted
 * occurrence of the phrase.
 *
 * The page and its rendered output must read like a premium, honest advisory offer.
 */
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";

import AiConsultingPage from "@/app/(marketing)/technology/ai-consulting/page";

const repoRoot = resolve(__dirname, "..", "..", "..");
const pageFile = join(
  repoRoot,
  "src",
  "app",
  "(marketing)",
  "technology",
  "ai-consulting",
  "page.tsx",
);

/** The required illustrative disclaimer (section 3) — not a case-study claim. */
const ILLUSTRATIVE_DISCLAIMER = /Not client case studies?/i;

/** A positive case-study claim: the phrase anywhere except inside the disclaimer. */
const CASE_STUDY_CLAIM = /(?<!Not client )case studies?/i;

const BANNED: { pattern: RegExp; reason: string }[] = [
  { pattern: /guarantee/i, reason: "no guarantee" },
  { pattern: /\d\s*%/, reason: "no percentage figures" },
  { pattern: /ROI/i, reason: "no ROI claims" },
  { pattern: /AaaS/, reason: "no AaaS abbreviation" },
  { pattern: /four divisions/i, reason: "no fixed division counts" },
  { pattern: /Realty/i, reason: "no Realty" },
  { pattern: /Commerce/i, reason: "no Commerce" },
  { pattern: /Industries/i, reason: "no Industries" },
  { pattern: /Industrial Platform/i, reason: "no Industrial Platform" },
  { pattern: /within one business day/i, reason: "no response-time promise" },
];

function assertNoBanned(label: string, source: string): void {
  const violations: string[] = [];
  for (const { pattern, reason } of BANNED) {
    if (pattern.test(source)) {
      violations.push(`${label} → ${reason}`);
    }
  }
  if (CASE_STUDY_CLAIM.test(source)) {
    violations.push(`${label} → positive case-study claim`);
  }
  expect(violations).toEqual([]);
}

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

describe("AI Consulting — honesty gate (source)", () => {
  it("ships no banned claim language in the page source", () => {
    const source = readFileSync(pageFile, "utf8");
    // The required illustrative disclaimer is the one permitted occurrence.
    expect(source).toMatch(ILLUSTRATIVE_DISCLAIMER);
    assertNoBanned("src/app/(marketing)/technology/ai-consulting/page.tsx", source);
  });
});

describe("AI Consulting — honesty gate (rendered)", () => {
  it("renders the page without banned claim language", () => {
    const text = renderedText(<AiConsultingPage />);
    // A surface that fails to render cannot prove anything — fail loudly.
    expect(text.length).toBeGreaterThan(200);
    expect(text).toMatch(ILLUSTRATIVE_DISCLAIMER);
    assertNoBanned("rendered /technology/ai-consulting", text);
  });
});
