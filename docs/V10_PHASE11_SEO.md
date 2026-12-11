# V10 Phase 11 — SEO

**Status:** Complete
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` §3.11 (F-K), §5 G10/G11
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests **169/169** (21 files) ✅ · build EXIT=0 ✅
**Runtime probe:** 75/75 (canonicals, FAQPage, titles, robots/sitemap on the standalone build)

---

## 1. Scope

Two registered gaps: **G10** (root-layout canonical footgun + FAQPage on only 2/13
routes) and **G11** (stale SEO docs + ~24 legacy `ZALVY_*` documents presented as if
current). No new routes, no keyword inventing — schema follows copy, claims follow data.

Files changed: `src/app/layout.tsx`, `src/data/faq.ts`, five marketing pages
(`/technology`, `/labs`, `/ventures`, `/companies`, `/about`), new
`src/__tests__/unit/seo.test.ts`, `docs/SEO_BASELINE.md` / `SEO_ROUTE_MATRIX.md` /
`SEO_CONTENT_ROADMAP.md` (rewritten), new `docs/LEGACY_DOCUMENTATION.md`, 24
`docs/ZALVY_*.md` (banner-marked).

## 2. G10 — canonical footgun removed

The root layout declared `alternates: { canonical: "/" }`. Any route that ever forgot to
set its own metadata would have **silently canonicalized to the homepage** — invisible,
high-impact, and exactly the kind of defect that survives review. Removed, with the
rationale recorded in place.

The fix is guarded three ways:

| Guard | Catches |
|---|---|
| `seo.test.ts` — layout source must contain no `canonical:` property | The footgun returning |
| `seo.test.ts` — every `(marketing)` route must export `metadata` / `generateMetadata` (15 files, enumerated from disk) | A future route forgetting metadata |
| `seo.test.ts` — `buildPageMetadata` must emit `alternates.canonical = path` | The helper drifting |

Home keeps its own explicit canonical; every other route was already emitting one via
`buildPageMetadata` — verified end-to-end at runtime (probe: all 13 static routes
canonicalize to `https://shribhuti.com/<path>`, never to the root).

## 3. G10 — FAQPage coverage 2/13 → 7/15

Five new grounded FAQ arrays in `src/data/faq.ts`, each rendered by `FAQBlock` **and**
fed to `faqSchema` from the same array (single-source — schema cannot drift from copy):

| Route | Block title | Items |
|---|---|---|
| `/technology` | "Before you deploy." | 5 — engagement start, three phases, capabilities, four controls, production proof |
| `/labs` | "Before you bring the question." | 4 — purpose, Explore/Validate/Spin out, graduation tests, collaborations |
| `/ventures` | "Before you bring the idea." | 4 — sourcing, day-one inheritance, four filters, independence |
| `/companies` | "How the group fits together." | 3 — four divisions, why a group, one contact path |
| `/about` | "Before you ask who we are." | 4 — definition, governance words, founding, one standard |

Every answer restates content already on the page or in `src/data/` — no new claims,
no numbers, voice rules applied (no banned adjectives, no exclamation marks). The three
division pages also gained a `#questions` SectionIndex/anchor where a section index
existed (`/technology`).

**Deliberately not schema'd:** `/verify`, insights hub, legal — no visible FAQ there,
and schema must never precede copy (recorded in the roadmap).

## 4. G11 — SEO documents rewritten

The three `docs/SEO_*` files described the retired ZALVY site ("Likely configured via
framework", `/platform` canonical, "AI Agents & Automation Platform"). All three are
rewritten against the shipped repo:

- **`SEO_BASELINE.md`** — verified metadata/canonical table, sitemap (16 URLs) +
  robots facts, indexability (noindex on `/login` + `/admin`), structured-data
  inventory by type and route, known gaps tied to open decisions.
- **`SEO_ROUTE_MATRIX.md`** — per-route matrix for all 15 routes + redirects + the
  coverage rules (FAQ follows copy, one H1 per page, tests as drift guards).
- **`SEO_CONTENT_ROADMAP.md`** — tiered plan grounded in current routes, with explicit
  preconditions (proof data-gated, `JobPosting` blocked by Phase 9, no doorway pages).

## 5. G11 — legacy documentation contained

- **`docs/LEGACY_DOCUMENTATION.md`** (new) — the map: 24 `ZALVY_*` files listed,
  old `PHASE_*` series and one-off audits marked historical, current canon table,
  policy (keep, banner, rewrite — never silently delete).
- **All 24 `ZALVY_*.md`** now open with a two-line Legacy banner pointing at the
  canon. Verified: no `src/` file reads any `ZALVY_*` document; only legacy
  `PHASE_3_IMPLEMENTATION.md` references two of them (itself marked historical).
- Cleanup: 22 of those files carried a UTF-8 BOM; the banner would have stranded it
  mid-file, so BOMs were stripped in the same pass.
- The `SEO_*` files were rewritten rather than bannered — they are current guidance.

## 6. Gates and probe

| Gate | Result |
|---|---|
| `npm run typecheck` | ✅ exit 0 |
| `npm run lint` (`--max-warnings=0`) | ✅ exit 0 |
| `npm test` | ✅ **169/169**, 21 files (+23 `seo.test.ts`) |
| `npm run build` | ✅ exit 0 |

Runtime probe (standalone build, port 3199, **75/75**): 13 routes × (200 · own-path
canonical · no root leak · brand-templated title) + FAQPage present on exactly the 7
routes with visible FAQs (absent elsewhere) + `/login` noindex + `robots.txt` and
`sitemap.xml` served with the static route set. Server stopped; temp files deleted.

## 7. Deferrals

- **Search Console / live-URL verification** — `[PASTE WEBSITE URL]` never supplied;
  §6.6 keeps the local build as source of truth.
- **FAQPage on `/verify` + insights hub** — copy-gated (write the visible FAQ first).
- **`JobPosting`** — blocked by Phase 9 (careers deferred).
- All changes remain **uncommitted** per instruction.
