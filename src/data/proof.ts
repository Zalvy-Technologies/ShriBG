/**
 * SHRIBHUTI GROUP proof — the only place case-study numbers and partner
 * logos may exist.
 *
 * This file is deliberately empty. The site's trust system is data-gated:
 * `EvidenceSection`, `Testimonials`, and `LogoWall` render from here and
 * return `null` when the arrays are empty, so the marketing surface can
 * never display proof that does not exist. Nothing is placeholder, nothing
 * is illustrative.
 *
 * Qualification rules before anything enters these arrays:
 *
 *  - Case studies: written client permission, a real engagement reference,
 *    and a measured outcome with a source. Estimates, ranges, or "up to"
 *    figures do not qualify — the number must survive the client asking
 *    where it came from.
 *  - Testimonials: a real person, approved under their own name, role, and
 *    organisation. Anonymous quotes and invented attributions do not
 *    qualify, and nothing may be edited in a way that changes its meaning.
 *  - Logos: an actual relationship (client, partner, or institution) and
 *    permission to use the mark. There is no default set and no "as seen
 *    on" filler — an empty wall is more credible than a fabricated one.
 */

/** One case study — the frame is context → system → measured outcome. */
export interface CaseStudy {
  /** Client name, only with written permission; otherwise the sector label. */
  client: string;
  sector: string;
  /** The situation the client started from. */
  context: string;
  /** What the group built — the system, not the process story. */
  system: string;
  /** The measured result, with its source available on request. */
  outcome: string;
  /** Headline figure for display — must be a real, sourced measurement. */
  metric?: { value: string; label: string };
}

/** A real relationship — name only; marks are added when licensed art exists. */
export interface PartnerLogo {
  name: string;
  /** Public URL of the organization, when it is appropriate to link out. */
  href?: string;
}

/** Published case studies — empty until real, permissioned numbers exist. */
export const CASE_STUDIES: CaseStudy[] = [];

/** Real partner/client names — empty until relationships are confirmed. */
export const PARTNER_LOGOS: PartnerLogo[] = [];

/** One attributed quotation — approved by the named person, under their own title. */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  organisation: string;
}

/** Client and partner quotations — empty until a named person approves one. */
export const TESTIMONIALS: Testimonial[] = [];
