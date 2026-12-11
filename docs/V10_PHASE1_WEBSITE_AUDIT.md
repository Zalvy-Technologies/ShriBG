# SHRIBHUTI GROUP — Phase 1: Complete Website Audit

> **Deliverable:** Website Audit Report — full-surface, evidence-based, 13 dimensions.
> **Scope:** every published route, shared chrome, navigation, copy, motion, SEO, analytics,
> and the infrastructure that carries them.
> **Method:** repository inspection with file-and-line evidence. Runtime claims are marked
> `[RUNTIME]` and were verified against the standalone production build where noted.
> **Baseline:** this report is a delta over `docs/REDESIGN_AUDIT_2026.md`, which recorded the
> pre-roadmap state. Everything marked **shipped** in that document's §10.4 has since been
> implemented and verified; this report audits the site as it stands, not as it was planned.
> **Status:** audit complete — no code changes in this phase.

**Verification at audit time:** `typecheck` ✅ · `lint --max-warnings=0` ✅ ·
`vitest` 78/78 (13 files) ✅ · `next build` 23 pages ✅.

---

## 1. Surface inventory (as built)

### 1.1 Marketing routes

| Route | Composition | Metadata | JSON-LD |
|---|---|---|---|
| `/` | Hero → TrustBand → Statement → DivisionsIndex → CapabilityGrid → OperatingStandard → EvidenceSection → MidPageCta → Principles → InsightsTeaser → VisionQuote → LogoWall → GroupCta (13 sections) | canonical `/`, OG, Twitter | Organization + WebSite |
| `/about` | PageHero → mission/vision → philosophy → founder → CtaCard | `buildPageMetadata` | Organization + WebSite |
| `/companies` | PageHero → 4 division panels → compounding loop → horizon → Cta | `buildPageMetadata` | — |
| `/technology` | PageHero → CapabilityGrid → engagement → posture → DivisionLinks → Cta | `buildPageMetadata` | Service |
| `/education` | PageHero → 6 pillars → journey → audience → DivisionLinks → Cta | `buildPageMetadata` | FAQPage |
| `/labs` | PageHero → inquiries → DivisionLinks → Cta | `buildPageMetadata` | — |
| `/ventures` | PageHero → thesis → formation → criteria → horizon → Cta | `buildPageMetadata` | — |
| `/insights` | hub + 3 essays | `buildPageMetadata` | Blog |
| `/insights/[slug]` | essay → DivisionLinks → GroupCta, per-post `generateMetadata` | canonical per post | BlogPosting |
| `/contact` | PageHero → form (5 reason codes) → details + FAQ | `buildPageMetadata` + SLA | FAQPage |
| `/verify` | credential lookup (client tool, server metadata) | `buildPageMetadata` | — |
| `/login` | server shell + client sign-in panel | `indexable: false` | — |
| `/legal/{privacy,terms,dpa}` | quiet legal pages | `buildPageMetadata` | Organization + WebSite |

### 1.2 Utility surfaces

- `not-found.tsx` — branded 404, `noindex`, two recovery links.
- `error.tsx` / `global-error.tsx` — present.
- Admin (`/admin/*`, 14 routes) — `robots: noindex` at layout level, RBAC-gated.
- Sitemap: 15 static entries + 3 insight posts, priorities set, auth surfaces excluded.
- Robots: allow-all with `/api/`, `/_next/` disallowed; explicit `GPTBot` allow; sitemap + host declared.

### 1.3 Retired routes (301, permanent)

`/solutions`, `/services`, `/agents`, `/automation`, `/security`, `/platform` → `/technology`;
`/studio`, `/blog`, `/changelog` → `/labs`; `/projects` → `/companies`; `/pricing` → `/contact`;
`/careers` → `/education`; `/search` → `/`. Trailing slashes normalized.

---

## 2. Scorecard

| # | Dimension | Grade | Evidence |
|---|---|---|---|
| 1 | Navigation & IA | **8/10** | single typed `megaNav`/`navLinks`/`footerNav` source; every label maps to a real route; brief's requested `Solutions`/`Careers` labels absent (see §3.1) |
| 2 | Homepage composition | **8/10** | 13 of the brief's 14 sections map 1:1; Testimonials + Security sections absent (see §3.2) |
| 3 | Design system | **9/10** | `tokens.css` / `typography.css` / `motion.css` are the real system; fluid scale; hairline-editorial consistency across 15 section components |
| 4 | Copywriting | **8.5/10** | executive voice, ban-list enforced by test (`proof.test.tsx` regex), no exclamation marks; hero subhead is a list rather than a promise (carried from F2 of the prior audit) |
| 5 | Visual identity | **9/10** | one canonical mark (`logo.tsx`), favicon + apple-touch-icon + OG image all exist; no invented marks anywhere |
| 6 | Trust system | **9/10** | `proof.ts` data-gated and empty; `TrustBand` states only checkable structural facts; `/verify` is a genuine differentiator surfaced above fold-2 |
| 7 | Conversion funnels | **7/10** | single `/contact` endpoint with SLA; three CTA placements (header, mid-page, final); no stage-aware routing, no secondary conversion (see §3.7) |
| 8 | Technical foundation | **8.5/10** | Next 16.2.10 / React 19.2.7 / TS strict; standalone output; security headers, CSP nonces, CSRF, rate limiting, analytics pipe all live; two config findings (§3.8) |
| 9 | Animation & motion | **9/10** | one motion vocabulary (`motion.css`), `prefers-reduced-motion` parity at CSS + JS layers, no infinite loops, restraint as default |
| 10 | Accessibility | **8.5/10** | skip link, `:focus-visible` at base layer, one `h1` per page via `PageHero`, `aria-label` on icon-only controls, Lighthouse a11y assertion ≥0.9 in CI |
| 11 | Performance | **8.5/10** | AVIF/WebP, 1-year immutable caching, `optimizePackageImports`, standalone bundle; Lighthouse budgets warn-level only (§3.9) |
| 12 | SEO & structured data | **8/10** | per-page canonical via `buildPageMetadata`, sitemap/robots/OG all present, 5 schema types in production use; gaps listed in §3.11 |
| 13 | Analytics & measurement | **8/10** | event taxonomy doc, `/api/analytics` + `/api/vitals` persisted, `PageAnalytics` reporter, `/admin/analytics` read surface; forward-path verified `[RUNTIME]` |

**Composite: 8.4/10.** The site is structurally sound, brand-compliant, and green on all four
gates. Every remaining deduction is either a brief-vs-build delta (§3), a gated item with a
recorded decision, or a small hygiene finding.

---

## 3. Findings (evidence-based)

### 3.1 F-A — Navigation: two brief labels are missing, one shipped label is extra

The brief specifies: `The Group · Capabilities · Solutions · Talent Programs · Labs · Insights ·
Partner With Us · Careers`.

Shipped (`src/config/navigation.ts:89-99`): `The Group · Capabilities · Talent Programs · Labs ·
Ventures · Insights · [Partner With Us]`.

| Brief label | Status | Reason |
|---|---|---|
| `Solutions` | **absent** | `/solutions` 301s to `/technology`; the label was **deferred by decision** (`REDESIGN_AUDIT_2026.md` §10.4 #5) — it ships only with a real outcomes index, never as a redirect |
| `Careers` | **absent** | `/careers` 301s to `/education`; no careers routes exist; `jobSchema` is implemented, tested, and gated until they do |
| `Ventures` | **shipped, not in brief** | real, indexable route; the brief's nav list omits it |

Nothing in `navigation.ts` points at a redirect — that invariant holds. Resolution options are
recorded in the Phase-1 decision queue (§6).

### 3.2 F-B — Homepage: two brief sections do not exist

Brief's 14 sections vs shipped 13:

| Brief section | Shipped equivalent | Delta |
|---|---|---|
| Hero | `Hero` | — |
| Trust bar | `TrustBand` | — |
| Statement | `Statement` | — |
| Divisions | `DivisionsIndex` | — |
| Capabilities | `CapabilityGrid` | — |
| Operating standard | `OperatingStandard` | — |
| **Testimonials** | `EvidenceSection` (case studies, data-gated → currently `null`) | **no testimonial component or data source exists anywhere in `src/`** |
| **Security** | none | **absent** — `/security` 301s to `/technology`; security is stated only as one of the four controls in `POSTURE` |
| CTA | `MidPageCta` | — |
| Principles | `Principles` | — |
| Insights | `InsightsTeaser` | — |
| Vision | `VisionQuote` | — |
| Logos | `LogoWall` (data-gated → currently `null`) | — |
| Final CTA | `GroupCta` | — |

Both absent sections are **proof-shaped**: testimonials require real, attributable quotes;
a security section requires real controls documentation. Neither may be fabricated — the
no-invented-proof rule (`proof.ts` header) governs them exactly as it governs case studies
and logos. They are gated, not missing-by-neglect.

### 3.3 F-C — Trust: correct, and deliberately empty

- `src/data/proof.ts` — arrays empty; `EvidenceSection` and `LogoWall` return `null`.
- `src/data/trust.ts:23-28` — `TRUST_STATS` is four structural facts (2024 founded, 04 divisions,
  01 engineering standard, 100% credentials verifiable), all checkable on-domain.
- No testimonial, logo, client name, or performance figure exists anywhere in `src/` that cannot
  be verified on this domain. **No finding. Recorded as compliant.**

### 3.4 F-D — Copy: ban list enforced, two soft spots remain

- Ban list regex lives in `src/__tests__/unit/proof.test.tsx:69` and currently runs against
  FAQ content only — the marketing prose itself is covered by review, not by test.
- Hero subhead remains a list of offers rather than a promise (inherited finding F2/§1.3 of the
  prior audit — flagged, not yet rewritten).

### 3.5 F-E — Visual identity: one mark, fully provisioned

- `src/components/layout/logo.tsx` — geometric serpentine S, canon per Brand Bible §3.
- `public/icons/favicon.svg`, `public/icons/apple-touch-icon.svg`, `public/og/shribhuti-og.png`
  (+ `.svg` source, + `generate.md`) — all present and wired in `layout.tsx` metadata.
- **No finding.** Any brief asking to "generate logo concepts" conflicts with this state (§6).

### 3.6 F-F — Legacy vocabulary: `ZLV-` certificate prefix

`ZLV-2026-XXXX` appears in `src/lib/email/templates.ts:200`, admin demo data
(`src/app/admin/certificates/page.tsx`, `api/admin/certificates/[id]/route.ts`), and
`admin-header.tsx:25`. It is the retired agency prefix on a credential format customers see.
Low severity (admin + email surfaces only), but it is the last `Zalvy`-adjacent string in
`src/` — a brand sweep found zero `Zalvy`/`zalvy` matches otherwise.

### 3.7 F-G — Conversion: single funnel, no secondary path

- One endpoint (`/contact`), one header CTA, one mid-page CTA, one final CTA. Stage-aware
  routing (the prior audit's "no stage-aware routing" finding) is unchanged.
- Newsletter/subscribe is **deliberately absent** — `footer.tsx:35` ("No newsletter grab") and
  `contact-form.tsx:379` ("No lists, no newsletters") are written decisions, not omissions.
- `/verify` is the site's only self-serve tool and sits in the footer + trust band, never in
  the header nav.

### 3.8 F-H — Technical: two configuration findings

1. **`typescript: { ignoreBuildErrors: true }`** (`next.config.ts:26`). The `typecheck` script
   gates locally, but `next build` itself will not fail on a type error — CI's Lighthouse
   workflow runs `npm run build` without a preceding `tsc`. Type errors could reach a
   deploy that only runs `build`.
2. **No CI workflow runs the four gates.** `.github/workflows/` contains only
   `lighthouse.yml`, `load-test.yml`, `visual-regression.yml`. typecheck/lint/test/build are
   verified manually or by the developer, never by CI.

### 3.9 F-I — Performance: budgets are warn-only, one stale audit URL

- `lighthouserc.json` asserts every metric at `"warn"` — nothing fails a deploy.
- `lighthouserc.json:10` audits `http://localhost:3000/platform`, which now 301s to
  `/technology`. Lighthouse follows the redirect, so the report scores `/technology` under a
  stale label; the URL list should be refreshed to current routes.
- Otherwise strong: AVIF/WebP, `minimumCacheTTL` 1 year, immutable static/font caching,
  `optimizePackageImports`, `webpackBuildWorker`, no source maps in production.

### 3.10 F-J — Accessibility: parity holds

- Skip link (`layout.tsx:145`), `:focus-visible` at base layer (`base.css:76`),
  `prefers-reduced-motion` at both CSS (`base.css:118`, `motion.css:357`) and JS
  (`hero.tsx`, `PageTransition.tsx` via `useReducedMotion`).
- One `h1` per page: `PageHero` renders `as="h1"` (`page-primitives.tsx:76`); legal pages and
  `verify`/`login` carry their own `h1`.
- Icon-only controls carry `aria-label`; theme toggle and drawer are keyboard-operable.
- Residual: no automated axe suite in unit tests — Lighthouse a11y (CI, warn ≥0.9) is the only
  automated a11y check.

### 3.11 F-K — SEO: solid mechanics, four gaps

Present: per-page canonical (`page-metadata.ts:39`), OG/Twitter on every route, sitemap with
priorities, robots with sitemap declaration, `Organization` + `WebSite` + `BreadcrumbList` +
`Service` + `FAQPage` + `Blog` schema in production, admin/login/404 all `noindex`.

Gaps:

1. **Root-layout canonical is `"/"`** (`layout.tsx:73-75`). Every current page overrides it, but
   any future route that forgets `buildPageMetadata` self-canonicalizes to the homepage — a
   silent, high-impact footgun.
2. **`FAQPage` exists on only 2 of 13 marketing routes** (contact, education); the helper is
   tested and reusable.
3. **`jobSchema` unused** — correct, gated on careers existing (§3.1).
4. **No hreflang / `x-default`** — correct for an English-only site (Phase 12 accepts
   English-first), recorded so it is re-checked if localization ships.

Stale documentation: `docs/SEO_BASELINE.md` (2026-09-15) still reads "No JSON-LD detected in
repo inspection — NOT CONFIGURED", which is now false; `docs/SEO_CONTENT_ROADMAP.md` predates
the brand and contains no `Shribhuti` reference. Both are legacy-era documents.

> **Closed Phase 11:** root-layout canonical removed and guarded by
> `src/__tests__/unit/seo.test.ts`; FAQPage now on 7/15 routes (visible FAQ required
> first); all three `docs/SEO_*` files rewritten against the shipped repo; legacy
> `ZALVY_*` docs banner-marked and indexed in `docs/LEGACY_DOCUMENTATION.md`. Gaps 3
> and 4 remain correct-by-design (careers deferral; English-first acceptance in
> Phase 12).

### 3.12 F-L — Analytics: pipe is real, verified

- `analytics_events` Prisma model; `/api/analytics` and `/api/vitals` persist;
  `PageAnalytics` client reporter; `/admin/analytics` read surface; `docs/ANALYTICS_*.md`
  taxonomy + implementation docs.
- Runtime verification (prior phase): no token → 403, with token → 204/200.
- Local Postgres is down, so events degrade to `[ANALYTICS_FALLBACK]` log lines — expected
  behavior, not a defect. Deploy requires `npx prisma db push`.

### 3.13 F-M — Content/IA for global scale

- English-only, single `locale: "en_US"` (`site.ts:12`), no i18n scaffolding in `src/`
  (`ZALVY_I18N_ARCHITECTURE.md` is legacy-era and unimplemented).
- No currency/locale switcher, no region pages, no hreflang — consistent with an English-first
  v1 and flagged for Phase 12 only.
- ~40 legacy `docs/ZALVY_*.md` and `docs/SEO_*` documents remain in the repo. Documentation
  hygiene only; no runtime impact.

---

## 4. What is already at brief-standard (do not rebuild)

1. Design token system and fluid typography — the brief's "design system" phase is largely
   shipped; work here is documentation, not re-architecture.
2. Voice discipline — ban list, no exclamation marks, no emoji, structural claims only,
   enforced in review and partially in test.
3. Proof gating — empty-by-design arrays; nothing fabricated anywhere.
4. Motion system — one vocabulary, reduced-motion parity, no infinite loops.
5. Security posture — CSP nonces, CSRF, rate limiting, security headers, RBAC admin.
6. Measurement — full event pipe from client to database to admin surface.
7. Metadata/sitemap/robots/canonical — mechanically complete.
8. The mark itself — one canonical logo, fully provisioned across favicon/OG/apple-touch.

---

## 5. Gap register (input to Phases 2–14)

> **Programme status: complete.** All fifteen gaps below are closed — seven
> implemented, five resolved as deliberate founder decisions (§6), and three
> closed as accepted deltas. The closing summary is
> [`V10_ROADMAP.md`](V10_ROADMAP.md); the phase records are `V10_PHASE2` …
> `V10_PHASE14`.

| ID | Gap | Phase | Blocked on |
|---|---|---|---|
| G1 | `Solutions` nav label + real outcomes index route | 3 (nav) | ✅ resolved §6.1 — accepted delta, deferred |
| G2 | `Careers` nav label + careers routes + `jobSchema` wiring | 3 (nav), 9 | ✅ resolved §6.1/§6.2 — deferred; careers phase gated on real routes |
| G3 | `Ventures` label absent from brief's nav list | 3 (nav) | ✅ resolved §6.1 — shipped label stands |
| G4 | Testimonials section + data source | 4 (homepage), 5 (trust) | ✅ closed Phase 4 — component + `TESTIMONIALS = []` data gate |
| G5 | Security section on homepage | 4 (homepage) | ✅ closed Phase 4 — `src/data/security.ts` + section, evidence-traced |
| G6 | Hero subhead is a list, not a promise | 4 (copy) | ✅ closed Phase 4 — founder chose option A |
| G7 | `ZLV-` prefix in certificate surfaces | 5 (identity) | ✅ resolved Phase 5 — founder chose `SHR-2026-XXXX`; `ZAL-` swept too |
| G8 | `ignoreBuildErrors: true` + no gate-running CI workflow | 10 (technical) | ✅ closed Phase 10 — `ignoreBuildErrors: false`; `.github/workflows/ci.yml` runs all four gates |
| G9 | Lighthouse budgets warn-only; stale `/platform` audit URL | 10 (technical) | ✅ closed Phase 10 — all 20 assertions at `error`; `/platform` → `/technology` |
| G10 | Root-layout canonical footgun; FAQPage coverage on 2/13 routes | 11 (SEO) | ✅ closed Phase 11 — canonical removed + `seo.test.ts` guard; FAQPage on 7/15 routes (copy-gated beyond) |
| G11 | Stale `SEO_BASELINE.md` / `SEO_CONTENT_ROADMAP.md`; ~40 legacy `ZALVY_*` docs | 11 (SEO) | ✅ closed Phase 11 — three SEO docs rewritten; `LEGACY_DOCUMENTATION.md` + banners on 24 `ZALVY_*` files |
| G12 | No secondary conversion path (deliberate: no newsletter) | 6 (funnels) | ✅ resolved §6.3, executed Phase 6 — stage-aware CTAs only, no new funnel |
| G13 | No axe suite in unit tests | 10 (technical) | ✅ closed Phase 10 — axe-core suite (11 tests) in `npm test`; F-P3-2 focus fixes included |
| G14 | English-only i18n scaffolding | 12 (global) | ✅ closed Phase 12 — English-first accepted for v1; acceptance record + 4 guards in `seo.test.ts` |
| G15 | Footer renders 550px wide inside a 390px viewport and is clipped site-wide | 5 (found by probe) | ✅ fixed Phase 5 — column gap responsive below `md`, desktop metrics unchanged |

---

## 6. Decision queue — RESOLVED (recorded at Phase 1 close)

> All six decisions below were put to the founder at the end of Phase 1 and resolved as
> marked. Phases that depend on them execute against these resolutions; no phase may
> reopen them without a new instruction.

### 6.1 Nav composition — affects Phase 3 ✅ RESOLVED: keep shipped nav, document delta

The shipped nav (`The Group · Capabilities · Talent Programs · Labs · Ventures · Insights ·
[Partner With Us]`) stands. `Solutions` and `Careers` remain deferred — a nav label pointing
at a 301 violates the invariant at the top of `navigation.ts`. The brief-vs-shipped delta is
documented in §3.1 and closed as an accepted difference, not a gap. **G1, G2, G3 → accepted
delta; no nav changes in Phase 3 beyond verification.**

### 6.1 Nav composition — affects Phase 3

The brief's nav list and the shipped nav disagree in both directions (`Solutions`/`Careers`
missing; `Ventures` extra). `Solutions` and `Careers` each require a real route before the
label may ship — a nav label pointing at a 301 violates the invariant documented at the top
of `navigation.ts`.

### 6.2 `Shribhuti Education` vs `Shribhuti Academy` ✅ RESOLVED: keep Education

Shipped name **Education** stands across route, nav, footer, schema, sitemap, and emails. The
later briefs' "Academy" naming is recorded here as an unresolved stylistic preference that
does not ship. **No rename release. Blast radius: zero.**

### 6.3 Secondary conversion ✅ RESOLVED: stage-aware CTAs only

Phase 6 improves routing of the existing CTAs (header / hero / mid-page / final) per page
stage. No newsletter, no subscription, no new funnel. The written commitments in
`footer.tsx:35` and `contact-form.tsx:379` ("No lists, no newsletters") are preserved verbatim.
**G12 → closed as deliberate; work is CTA placement logic only.**

### 6.4 Framework version ✅ RESOLVED: harden + document, no downgrade

The repo runs Next.js 16.2.10 / React 19.2.7 — ahead of the brief's "upgrade to Next.js 15".
Phase 10 executes as: fix the technical findings from §3.8–§3.10 (G8, G9, G13), and document
the actual stack. **No dependency downgrade.**

### 6.5 Logo/favicon concepts ✅ RESOLVED: audit + document identity

Phase 7 executes as an identity-system audit: verify mark usage consistency across all
surfaces, document variants/clear-space/rules in the Brand Bible. **No new marks are drawn —
the geometric serpentine S (`logo.tsx`) remains canon per Brand Bible §3.**

### 6.6 Website URL ✅ RESOLVED: local build is the source of truth

No deployed URL supplied. All runtime-sensitive findings are verified against the local
standalone production build (`node .next/standalone/server.js`). If a URL is supplied in a
later instruction, §3.8, §3.9, and §3.11 get re-checked against it.

---

## 7. Method & confidence

- Every finding cites a file path and line number that exists at audit time.
- Grades reflect shipped state only; planned-but-deferred items are recorded as gaps with
  their gates, never as deficiencies.
- Proof-related findings were cross-checked against `src/data/proof.ts` and `src/data/trust.ts`
  to confirm no unsubstantiated claim has entered the surface.
- The four gates were run at audit start (§ header) — all green.
