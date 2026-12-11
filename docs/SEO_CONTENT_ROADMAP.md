# SEO CONTENT ROADMAP — SHRIBHUTI GROUP

**Rewritten:** V10 Phase 11 (G11). Supersedes the 2026-09-15 ZALVY-era tier list
("AI Agents capabilities", "Agent architecture" — positioning the group does not own).
Tiers below are grounded in the shipped route set and the voice rules: structural and
methodological claims only, no banned adjectives, no numbers that are not in
`src/data/`.

## Status of what exists

The 15 marketing routes already carry unique titles, descriptions, canonicals, and
breadcrumbs (`docs/SEO_ROUTE_MATRIX.md`). Three insight posts are live. The gap is not
thin pages — it is **absence of depth on the routes that exist** and **proof surfaces
that are data-gated** (`src/data/proof.ts` is empty by design until collection runs).

## Tier 1 — deepen existing routes (highest intent)

| Target | Why | Precondition |
|---|---|---|
| `/technology` capability anchors (`#slug`) | Each capability is a Service node with its own fragment URL — deserves 150–200 words of indexable copy under it | Voice check per page |
| `/education` tracks + admission | High-intent queries ("project-based software training", "verifiable credential") land here | Nothing — copy is shippable |
| `/insights` cadence | The only `changeFrequency: weekly` route; freshness signal is currently 3 posts | Founder content engine (existing doc) |

## Tier 2 — structured-data expansion (schema follows copy)

| Target | Precondition |
|---|---|
| `FAQPage` on `/verify` (how verification works, what `SHR-2026-XXXX` means) | Write the visible FAQ first — schema never precedes copy |
| `FAQPage` on `/insights` hub | Same rule |
| `JobPosting` via existing `jobSchema` | **Blocked — careers deferred (Phase 9)**; no routes, no nav label |
| `Organization` sameAs / profile links | Only real, verifiable profiles — none invented |

## Tier 3 — long-tail, after proof exists

- Division comparison content (`/companies` loop narrative) — needs real case outcomes.
- Testimonial/case-study pages — **blocked on `src/data/proof.ts`**; validators and
  collection system are ready (Phase 8), arrays stay empty until sourced.
- Anything numeric (timelines, cohort sizes, deployment counts) — banned until it
  exists in a tracked data file.

## Explicit non-goals

- No programmatic doorway pages (one URL per keyword permutation).
- No invented Q&A pairs for rich results.
- No career/internship SEO until Phase 9's release condition is met.
- Local-pack / map SEO — no address surface is shipped.

## Measurement

- Lighthouse SEO ≥0.9 enforced at error level in CI (`lighthouserc.json`, G9).
- Sitemap freshness is automatic — `src/app/sitemap.ts` reads `INSIGHTS` directly.
- Post-deploy: Search Console verification once `[PASTE WEBSITE URL]` is supplied
  (§6.6 — local standalone build remains source of truth until then).
