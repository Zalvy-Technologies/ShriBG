# SEO BASELINE — SHRIBHUTI GROUP

**Rewritten:** V10 Phase 11 (G11). Supersedes the 2026-09-15 ZALVY-era baseline, which
described a site that no longer exists ("Likely configured via framework", "Files not
verified in repo"). Every line below is verified against the repository as shipped.

## 1. Metadata

| Surface | State | Evidence |
|---|---|---|
| Root defaults | `metadataBase`, title template (`%s — Shribhuti Group`), description, keywords, OG + Twitter | `src/app/layout.tsx` |
| Per-route metadata | Every route under `src/app/(marketing)` exports `metadata` or `generateMetadata` — enforced by test | `src/__tests__/unit/seo.test.ts` |
| Canonical | Set **per route** by `buildPageMetadata` (`alternates.canonical = path`); home sets its own; the root layout declares **none** (G10 footgun removed) | `src/lib/page-metadata.ts`, `src/app/layout.tsx` |
| Titles | Page title + brand template; OG/Twitter titles `${title} — Shribhuti Group` | `src/lib/page-metadata.ts` |
| OG images | 1200×630 from `site.ogImage`, `summary_large_image` card | `src/lib/page-metadata.ts` |
| Index control | `indexable: false` → `robots noindex/nofollow` on `/login`; `/admin` layout sets `robots: { index: false, follow: false }` | `login/page.tsx`, `admin/layout.tsx` |

**Guardrail:** `src/__tests__/unit/seo.test.ts` fails the build if (a) the root layout
regains a `canonical:` property, (b) any marketing route drops its metadata export, or
(c) `buildPageMetadata` stops emitting a per-path canonical.

## 2. Sitemap / robots

- **`src/app/sitemap.ts`** — 16 URLs: 13 static routes (`/`, `/about`, `/companies`,
  `/technology`, `/education`, `/labs`, `/ventures`, `/insights`, `/contact`, `/verify`,
  `/legal/privacy`, `/legal/terms`, `/legal/dpa`) + 3 insight posts, each with priority
  and changeFrequency. Driven by the same `INSIGHTS` array as the page, so posts cannot
  ship unlisted.
- **`src/app/robots.ts`** — `allow: /`, `disallow: /api/` and `/_next/`, sitemap +
  host pointers, explicit `GPTBot` allowance.
- No `public/robots.txt` — the metadata route is the single source (a static file would
  shadow it and drift).

## 3. Indexability

- All marketing routes indexable except `/login` (noindex) and everything under
  `/admin` (noindex).
- 27 permanent redirects in `next.config.ts` (trailing-slash normalization + legacy
  ZALVY-era paths: `/platform`→`/technology`, `/careers`→`/education`, `/blog`→`/labs`,
  `/pricing`→`/contact`, …) — no route serves a 404 that a legacy link expects.
- `output: "standalone"` — no runtime route params beyond `[slug]` insights; no
  soft-404 surfaces.

## 4. Structured data

| Type | Where |
|---|---|
| `Organization` + `WebSite` | `/` (`jsonld-home`), `/about` |
| `FAQPage` | **7 of 15 routes** — `/contact`, `/education`, `/technology`, `/labs`, `/ventures`, `/companies`, `/about` (G10 coverage; each fed by the same array as the visible FAQ) |
| `Service` (one node per capability, anchored `#slug`) | `/technology` |
| `BreadcrumbList` | Every page using `Breadcrumb` (`page-primitives.tsx`) |
| `BlogPosting` graph | `/insights` + each `/insights/[slug]` |
| Legal graphs | `/legal/terms`, `/legal/dpa` |

Not emitted: `JobPosting` (`jobSchema` exists but careers is deferred — Phase 9),
`FAQPage` on `/verify` / legal / insights hub (no visible FAQ there — schema must not
precede copy).

## 5. Known gaps (registered, not silent)

| Gap | Status |
|---|---|
| No live Search Console / deployed-URL verification — `[PASTE WEBSITE URL]` never supplied; local build is source of truth (§6.6) | Deferred by decision |
| OG image is SVG-based favicon family; square PNG OG logo (Phase 7 I-7) | Deferred, Phase 7 record |
| FAQPage coverage could reach `/verify` + insights hub if copy is added | Copy-gated |
| Lighthouse SEO category enforced at ≥0.9 in CI (`lighthouserc.json`, error level, G9) | Enforced |

## 6. Content baseline

See `docs/SEO_CONTENT_ROADMAP.md` (rewritten, current strategy) and
`docs/SEO_ROUTE_MATRIX.md` (per-route table). Legacy ZALVY SEO artifacts are indexed in
`docs/LEGACY_DOCUMENTATION.md`.
