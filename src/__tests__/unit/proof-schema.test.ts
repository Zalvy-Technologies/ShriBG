import { describe, expect, it } from "vitest";

import { CASE_STUDIES, PARTNER_LOGOS, TESTIMONIALS, type CaseStudy } from "@/data/proof";
import { SECURITY_CONTROLS } from "@/data/security";
import {
  validateCaseStudy,
  validatePartnerLogo,
  validateSecurityControl,
  validateTestimonial,
} from "@/lib/proof-validation";

/**
 * Phase 8 — proof-collection readiness.
 *
 * Two layers:
 *  1. Live arrays: every entry that ships today must pass its validator.
 *     (The proof arrays are empty by design, so this is trivially true for
 *     them; the six security controls give it real coverage now.)
 *  2. Fixtures: each qualification rule from `proof.ts` is executable —
 *     a future entry that violates it fails with a named field, not silently.
 *
 * Truth and permission are human steps; structure is what machines check.
 * The collection procedure lives in `docs/PROOF_COLLECTION_SYSTEM.md`.
 */

const validStudy: CaseStudy = {
  client: "Fixture client",
  sector: "Fixture sector",
  context: "Fixture context sentence for the case-study frame.",
  system: "Fixture system sentence describing what was built.",
  outcome: "Fixture outcome sentence describing the measured result.",
  metric: { value: "6 systems", label: "connected into one record" },
};

describe("proof — live arrays pass validation", () => {
  it("every shipped case study is structurally complete", () => {
    for (const study of CASE_STUDIES) {
      expect(validateCaseStudy(study)).toEqual([]);
    }
  });

  it("every shipped logo entry is structurally complete", () => {
    for (const logo of PARTNER_LOGOS) {
      expect(validatePartnerLogo(logo)).toEqual([]);
    }
  });

  it("every shipped testimonial is structurally complete", () => {
    for (const testimonial of TESTIMONIALS) {
      expect(validateTestimonial(testimonial)).toEqual([]);
    }
  });

  it("every shipped security control is structurally complete", () => {
    expect(SECURITY_CONTROLS.length).toBeGreaterThanOrEqual(6);
    for (const control of SECURITY_CONTROLS) {
      expect(validateSecurityControl(control)).toEqual([]);
    }
  });
});

describe("proof — validators reject incomplete entries", () => {
  it("accepts a complete case study", () => {
    expect(validateCaseStudy(validStudy)).toEqual([]);
  });

  it("names every missing case-study field", () => {
    const broken = { ...validStudy, client: "", context: "  ", metric: { value: "", label: "" } };
    const errors = validateCaseStudy(broken);
    expect(errors).toEqual(
      expect.arrayContaining([
        "client must be a non-empty string",
        "context must be a non-empty string",
        "metric.value must be a non-empty string",
        "metric.label must be a non-empty string",
      ]),
    );
  });

  it('rejects "up to" metrics — estimates do not qualify', () => {
    const estimate = { ...validStudy, metric: { value: "up to 80%", label: "faster" } };
    expect(validateCaseStudy(estimate)).toEqual([
      'metric.value must be a measured figure — "up to" estimates do not qualify',
    ]);
  });

  it("rejects anonymous attributions and short quotes", () => {
    const errors = validateTestimonial({
      quote: "Too short.",
      name: "Anonymous",
      role: "",
      organisation: "Fixture Org",
    });
    expect(errors).toEqual(
      expect.arrayContaining([
        "quote is too short to be a real quotation",
        "name must identify the person — anonymous quotes do not qualify",
        "role must be a non-empty string",
      ]),
    );
  });

  it("requires absolute URLs on logo entries", () => {
    expect(validatePartnerLogo({ name: "Fixture", href: "/about" })).toEqual([
      "href must be an absolute http(s) URL",
    ]);
    expect(validatePartnerLogo({ name: "Fixture", href: "https://example.com" })).toEqual([]);
  });

  it("requires security controls to carry a verifiable body and evidence", () => {
    const errors = validateSecurityControl({ title: "T", body: "too short", evidence: [] });
    expect(errors).toEqual(
      expect.arrayContaining([
        "body must be a verifiable sentence of more than 40 characters",
        "evidence must list at least one implementing file",
      ]),
    );
  });
});
