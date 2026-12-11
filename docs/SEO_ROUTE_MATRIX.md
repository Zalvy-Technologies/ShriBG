# SEO ROUTE MATRIX — SHRIBHUTI GROUP

**Rewritten:** V10 Phase 11 (G11). Supersedes the 2026-09-15 ZALVY-era matrix (its
titles, "AI Agents & Automation Platform" positioning, and `/platform` canonical no
longer exist). Verified against `src/app` as shipped; titles are the `<title>` source
strings (the root layout appends `— Shribhuti Group` via template).

Legend: ✅ emitted · — not applicable · canonical is per-route from `buildPageMetadata`
unless noted.

| Route | Index | Title (source) | FAQPage | Other JSON-LD | Notes |
|---|---|---|---|---|---|
| `/` | ✅ | `SHRIBHUTI GROUP — Building What Comes Next.` (absolute) | — | Organization, WebSite, Breadcrumb | Own canonical in `page.tsx` |
| `/about` | ✅ | Who We Are | ✅ | Organization, WebSite, Breadcrumb | |
| `/companies` | ✅ | Our Companies | ✅ | Breadcrumb | |
| `/technology` | ✅ | Technology Services | ✅ | Service ×6 (capability `#slug` anchors), Breadcrumb | |
| `/education` | ✅ | Education | ✅ | Breadcrumb | |
| `/labs` | ✅ | Labs | ✅ | Breadcrumb | |
| `/ventures` | ✅ | Ventures | ✅ | Breadcrumb | |
| `/insights` | ✅ | Insights | — | BlogPosting graph, Breadcrumb | Index fed by `INSIGHTS` |
| `/insights/[slug]` | ✅ | per-post via `generateMetadata` | — | BlogPosting, Breadcrumb | 3 posts live |
| `/contact` | ✅ | Contact | ✅ | FAQPage + Breadcrumb | |
| `/verify` | ✅ | Credential Verification | — | Breadcrumb | Sample records only (Phase 5) |
| `/legal/privacy` | ✅ | Privacy Policy | — | Breadcrumb | |
| `/legal/terms` | ✅ | Terms of Service | — | legal graph, Breadcrumb | |
| `/legal/dpa` | ✅ | Data Processing Agreement | — | legal graph, Breadcrumb | |
| `/login` | ❌ noindex | Sign In | — | — | `indexable: false` |
| `/admin/*` | ❌ noindex | Admin dashboard | — | — | `robots: {index:false, follow:false}` |

## Redirects into this matrix (all 301, `next.config.ts`)

`/platform`, `/services`, `/solutions`, `/agents`, `/automation`, `/security` →
`/technology` · `/studio`, `/blog`, `/changelog` → `/labs` · `/projects` →
`/companies` · `/pricing` → `/contact` · `/careers` → `/education` · `/search` → `/` ·
plus trailing-slash normalization and `:path*` variants (27 rules total).

## Coverage rules

- **FAQPage only where a visible FAQ exists** — schema is generated from the same
  `FaqItem[]` array the page renders (`src/data/faq.ts`), so it can never drift from
  copy. 7/15 routes currently qualify.
- **H1:** one per route, owned by `PageHero` (breadcrumb + hero pair) — no page defines
  a competing `h1`.
- **Guards:** `src/__tests__/unit/seo.test.ts` (canonical + metadata exports) and
  `src/app/sitemap.ts` (URL list) fail the build on drift.
