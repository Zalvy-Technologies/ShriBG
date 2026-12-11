/**
 * SHRIBHUTI GROUP proof validation — structural gates for every entry that
 * may enter `src/data/proof.ts` or `src/data/security.ts`.
 *
 * Phase 8 (proof-collection readiness): the arrays are empty today and the
 * components render nothing until they are not. These validators make the
 * qualification rules written in `proof.ts` executable, so when the first
 * real, permissioned entry arrives it either passes the suite or fails with
 * a named field instead of shipping half-attributed.
 *
 * What is deliberately NOT validated here:
 *  - Truth. Whether a number is real, a quote was approved, or a relationship
 *    exists is a human permission step (see `docs/PROOF_COLLECTION_SYSTEM.md`).
 *  - Evidence files exist on disk — that check needs the filesystem and lives
 *    in `security-claims.test.ts`.
 *  - Voice — ban-list and exclamation scanning already run over marketing
 *    copy in the proof and trust suites.
 *
 * Every function returns a list of human-readable problems; an empty list
 * means the entry is structurally complete.
 */
import type { CaseStudy, PartnerLogo, Testimonial } from "@/data/proof";
import type { SecurityControl } from "@/data/security";

function requireText(value: unknown, field: string, errors: string[]): void {
  if (typeof value !== "string" || value.trim().length === 0) {
    errors.push(`${field} must be a non-empty string`);
  }
}

/** Structural rules for a case study (frame: context → system → outcome). */
export function validateCaseStudy(study: CaseStudy): string[] {
  const errors: string[] = [];
  requireText(study.client, "client", errors);
  requireText(study.sector, "sector", errors);
  requireText(study.context, "context", errors);
  requireText(study.system, "system", errors);
  requireText(study.outcome, "outcome", errors);
  if (study.metric) {
    requireText(study.metric.value, "metric.value", errors);
    requireText(study.metric.label, "metric.label", errors);
    // proof.ts: estimates and "up to" figures do not qualify — the number
    // must survive the client asking where it came from.
    if (typeof study.metric.value === "string" && /^\s*up to\b/i.test(study.metric.value)) {
      errors.push('metric.value must be a measured figure — "up to" estimates do not qualify');
    }
  }
  return errors;
}

/** Structural rules for a partner/client logo entry. */
export function validatePartnerLogo(logo: PartnerLogo): string[] {
  const errors: string[] = [];
  requireText(logo.name, "name", errors);
  if (logo.href !== undefined) {
    if (!/^https?:\/\/[^\s]+$/i.test(logo.href)) {
      errors.push("href must be an absolute http(s) URL");
    }
  }
  return errors;
}

/** Structural rules for an attributed quotation. */
export function validateTestimonial(testimonial: Testimonial): string[] {
  const errors: string[] = [];
  requireText(testimonial.quote, "quote", errors);
  requireText(testimonial.name, "name", errors);
  requireText(testimonial.role, "role", errors);
  requireText(testimonial.organisation, "organisation", errors);
  if (typeof testimonial.quote === "string" && testimonial.quote.trim().length < 20) {
    errors.push("quote is too short to be a real quotation");
  }
  if (typeof testimonial.name === "string" && /anonymous/i.test(testimonial.name)) {
    errors.push("name must identify the person — anonymous quotes do not qualify");
  }
  return errors;
}

/**
 * Structural rules for a security control. Existence of each evidence file
 * is asserted separately by `security-claims.test.ts`.
 */
export function validateSecurityControl(control: SecurityControl): string[] {
  const errors: string[] = [];
  requireText(control.title, "title", errors);
  if (typeof control.body !== "string" || control.body.trim().length <= 40) {
    errors.push("body must be a verifiable sentence of more than 40 characters");
  }
  if (!Array.isArray(control.evidence) || control.evidence.length === 0) {
    errors.push("evidence must list at least one implementing file");
  } else {
    for (const file of control.evidence) {
      if (typeof file !== "string" || file.trim().length === 0) {
        errors.push("evidence entries must be non-empty repo-relative paths");
      }
    }
  }
  return errors;
}
