# PROOF COLLECTION SYSTEM

**Status:** current — rewritten Phase 8 (V10), supersedes the 2026-09-15 version.
**Authority:** `src/data/proof.ts` (qualification rules) · `src/data/security.ts`
(evidence-traced controls) · this document (procedure).

The site's trust system is data-gated. Proof arrays ship empty, the components
return `null` when they are, and tests fail if an entry is structurally
incomplete or if a security claim loses its implementing file. An empty proof
surface is the design; a fabricated one is a defect.

---

## 1. What exists today

| Array | File | Renders | Enforced by |
|---|---|---|---|
| `CASE_STUDIES` (empty) | `src/data/proof.ts` | `EvidenceSection` → `null` when empty | `proof.test.tsx`, `proof-schema.test.ts` |
| `TESTIMONIALS` (empty) | `src/data/proof.ts` | `Testimonials` → `null` when empty | `proof-schema.test.ts` **+ hard tripwire** (§4) |
| `PARTNER_LOGOS` (empty) | `src/data/proof.ts` | `LogoWall` → `null` when empty | `proof.test.tsx`, `proof-schema.test.ts` |
| `SECURITY_CONTROLS` (6 shipped) | `src/data/security.ts` | `SecuritySection` | `security-claims.test.ts` (evidence files must exist), `proof-schema.test.ts` |

Validators: `src/lib/proof-validation.ts` — structural completeness only.
Truth and permission are human steps; structure is what machines check.

## 2. Qualification rules (from `proof.ts`, executable)

**Case studies** — written client permission, a real engagement reference, and
a measured outcome with a source. Estimates, ranges, and "up to" figures do
not qualify: the number must survive the client asking where it came from.
Frame is context → system → measured outcome.

**Testimonials** — a real person, approved under their own name, role, and
organisation. No anonymous quotes, no invented attributions, no edits that
change meaning.

**Logos** — an actual relationship (client, partner, or institution) and
permission to use the mark. No default set, no "as seen on" filler.

**Security controls** — implemented in this repository, every claim traceable
to the file that implements it (`evidence` is checked for existence by the
suite). Nothing aspirational; no "enterprise-grade" without a file behind it.

## 3. How to add an entry

1. **Obtain and record the permission first** — written approval for the
   client name, the quotation, or the logo. If permission cannot be produced,
   the entry does not ship (use a sector label instead of a client name).
2. **Edit only the source arrays** in `src/data/proof.ts` or
   `src/data/security.ts`. Never hardcode proof in a component or page.
3. **Fill every field.** `validateTestimonial` etc. will name the missing
   field; the metric must be a measured figure (an "up to" value fails).
   For security controls, list every file that implements the claim.
4. **Run the gates:**
   `npm run typecheck && npm run lint && npm test && npm run build`.
   The suite validates structure, banned vocabulary, evidence-file existence,
   and the data-gated render path.
5. **Update the tripwire deliberately** if the entry is a testimonial (§4).

## 4. The testimonial tripwire

`src/__tests__/unit/security-claims.test.ts` asserts
`expect(TESTIMONIALS).toHaveLength(0)`. This is intentional: the first real
quotation cannot enter the site by accident. When a named person has approved
one under their own title, add the quote **and** remove/adjust that assertion
in the same commit, with the approval recorded in the commit message. The
band then renders; every other test keeps enforcing structure.

## 5. Collection pipeline (unchanged)

1. Customer interview → 2. Implementation story → 3. Measurable outcome →
4. Testimonial with approval → 5. Case study with permission.

Sources that qualify: pilot customers, permissioned usage metrics, founder-led
case studies, institutional relationships. Sources that never qualify: stock
testimonials, agency award pages, invented customers, internal estimates
presented as results.

## 6. Missing proof (the standing gap)

- Customer stories and case studies — **none exist yet**; first real
  engagement with permission unlocks `CASE_STUDIES`.
- Testimonials — **none**; blocked by design on the tripwire (§4).
- Partner/client logos — **none**; names appear only when the relationship is
  real, artwork when it is licensed.
- Benchmarks and product metrics — **none**; only measured, sourced figures
  enter a case study's `metric`.

## 7. Prohibitions

- No fabricated testimonials, logos, numbers, quotes, or customers — ever.
- No placeholder or "example" entries in the data files; emptiness is the
  placeholder.
- No claim that cannot be traced to a file (security) or a source (metrics).
- An empty section renders nothing. That is the correct state until the
  permissioned proof exists.
