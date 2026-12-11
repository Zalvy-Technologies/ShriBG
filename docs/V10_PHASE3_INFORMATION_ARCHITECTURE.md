# V10 Phase 3 — Information Architecture

**Status:** Complete
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` §3.1 (F-A), §5 (G1–G3), §6.1 decision
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests **84/84** ✅ · build 23 pages ✅

---

## 1. Scope constraint

Audit §6.1 resolved the nav-composition question at Phase 1 close and is binding:

> The shipped nav (`The Group · Capabilities · Talent Programs · Labs · Ventures · Insights ·
> [Partner With Us]`) stands. `Solutions` and `Careers` remain deferred. **G1, G2, G3 →
> accepted delta; no nav changes in Phase 3 beyond verification.**

Phase 3 therefore executes as **verify + document**. Composition was not touched: no label was
added, removed, renamed, or repointed. Two non-compositional changes were made, both recorded
in §6:

1. **Active-route indication** — an accessibility/orientation attribute (`aria-current`) plus a
   visual current-page rule. No href, label, or grouping changed.
2. **An invariant test** — the rule already documented at the top of `navigation.ts` is now
   enforced by the suite, so a future label cannot be added against a redirect.

---

## 2. Sitemap (as built)

### 2.1 Public institutional surface — 15 routes

```
/                                  Home (13 sections)
├─ The Group
│  ├─ /about                       Who we are — mission, vision, philosophy, founder
│  └─ /companies                   The four divisions + compounding loop
├─ Divisions
│  ├─ /technology                  Capabilities — 6 capability areas
│  ├─ /education                   Talent Programs — 6 pillars (name frozen by §6.2)
│  ├─ /labs                        Research, inquiries, experiments
│  └─ /ventures                    Thesis, formation, criteria, horizon
├─ Insights
│  ├─ /insights                    Hub (3 essays as built)
│  └─ /insights/<slug>             Essay pages — BlogPosting, canonical per post
├─ Utility
│  ├─ /contact                     Form (5 reason codes) + FAQ + SLA
│  ├─ /verify                      Credential lookup (in sitemap, priority 0.4)
│  └─ /login                       Sign-in (indexable: false)
└─ Legal
   ├─ /legal/privacy
   ├─ /legal/terms
   └─ /legal/dpa
```

`src/app/sitemap.ts` publishes the institutional surface + insight posts and deliberately
omits `/login` and everything behind auth. Admin (`/admin/*`, 15 pages) is `noindex` at layout
level and RBAC-gated. Route handlers (`/api/*`) are not pages.

### 2.2 Retired routes — 27 permanent redirects

| Retired source (×`/:path*` variants) | Destination | Rationale |
|---|---|---|
| `/solutions`, `/services`, `/agents`, `/automation`, `/security`, `/platform` | `/technology` | Agency-era labels folded into the capability route |
| `/studio`, `/blog`, `/changelog` | `/labs` | Content surfaces folded into Labs |
| `/projects` | `/companies` | Renamed |
| `/pricing` | `/contact` | No pricing page; conversation is the funnel (§6.3) |
| `/careers` | `/education` | Careers deferred (G2); Education is the shipped route (§6.2) |
| `/search` | `/` | No search surface |
| `/:path+/` (trailing slash) | `/:path+` | Canonical URL normalization |

All are `permanent: true` so bookmarks and link equity survive the rebrand. Retired sources
are never navigation targets — enforced by test (§5).

---

## 3. Navigation model

One typed source drives all three surfaces: **`src/config/navigation.ts`**.

| Export | Consumers | Content |
|---|---|---|
| `megaNav` | Desktop header mega-menu, mobile drawer | `The Group` → **Divisions** (Technologies, Education, Labs, Ventures) + **Company** (Who We Are, Our Companies) |
| `navRoutes` | Header bar, mobile drawer | Capabilities · Talent Programs · Labs · Ventures · Insights |
| `navCtas` | Header tail, drawer foot | Partner With Us → `/contact` (primary) |
| `footerNav` | Footer, 4 columns | Group · Divisions · Engage · Legal |

**Documented invariant** (top of `navigation.ts`): every label maps to a real, indexable
route; nothing in the file may point at a redirect. Previously this was prose only — see §5.

Division routes appear twice by design: once as a category-level bar link and once inside the
mega-menu directory. The file's header comment records this as intentional, not duplication.

### 3.1 Brief-vs-shipped delta (G1–G3, closed)

| Brief nav label | Shipped state | Status |
|---|---|---|
| `Solutions` | No route; `/solutions` 301s to `/technology` | **Deferred (G1)** — a label pointing at a 301 violates the invariant. Unblock: ship a real indexable outcomes route. |
| `Careers` | No route; `/careers` 301s to `/education` | **Deferred (G2)** — gated on real career routes + `jobSchema`; §6.2 keeps Education as the shipped name. |
| `Ventures` | Present (`/ventures`) | **Extra vs brief, accepted (G3)** — Ventures is a named business line in the brief's own vision; the shipped label stands. |
| `Partner With Us` | Header CTA, not a bar label | Accepted — conversion element, not IA. |

The remaining brief labels (`The Group`, `Capabilities`, `Talent Programs`, `Labs`, `Insights`)
all ship. Delta is documented, not a gap.

---

## 4. URL conventions

- Lowercase kebab segments only; dynamic segments only at `/insights/<slug>`.
- No trailing slashes in any link — non-canonical forms 301 to the canonical form.
- Internal links are root-relative strings; external links go through `Link` with
  `target="_blank" rel="noopener noreferrer nofollow"`.
- Auth (`/login`) and utility (`/verify`) live outside the sitemap's institutional surface
  (verify is included at low priority; login is `indexable: false`).
- API handlers are never linkable destinations (`/api/*` excluded by test).

---

## 5. Verification performed

### 5.1 Static — new invariant test (6 cases)

`src/__tests__/unit/navigation.test.ts` walks `src/app/**/page.tsx` to derive the real route
set, imports `next.config.ts`'s `redirects()`, and collects all 29 links from
`navigation.ts`. Cases:

1. Complete link inventory (mega/bar/CTA/footer counts, `/` exists).
2. Every label non-empty; every href root-relative, lowercase, no trailing slash, no `//`,
   never under `/admin` or `/api`.
3. **Every href resolves to a route that exists in `src/app`** (static or dynamic match).
4. **No href matches any redirect source** — a label can never land on a 301.
5. Labels/hrefs unique within each list (cross-list division repeats are by design).
6. Every primary-nav destination is also reachable from the footer (no orphan section).

### 5.2 Browser — 9 checks against the production build

| Check | Result |
|---|---|
| `aria-current="page"` on `Capabilities` at `/technology` | ✅ |
| Active rule (`::after`) renders, 74.8px | ✅ |
| Mega menu opens (`aria-expanded=true`, `role=menu` visible) | ✅ |
| Escape closes mega menu | ✅ |
| `The Group` trigger carries `aria-current` at `/about` | ✅ |
| Mobile drawer opens as `role="dialog" aria-modal` | ✅ |
| Drawer marks current page (`Talent Programs` + Education item tinted) | ✅ |
| Escape closes drawer (`aria-expanded=false`) | ✅ |
| Drawer element removed after exit animation | ✅ |

Screenshots reviewed: desktop active bar, mega menu open, `/about` trigger state, mobile
drawer — all render correctly in dark theme.

### 5.3 Pre-existing a11y baseline (verified, not rebuilt)

`aria-expanded` / `aria-haspopup` / `aria-controls` on triggers; `role="menu"` +
`role="menuitem"` in the panel; Enter/Space/ArrowDown open; global Escape handler;
`role="dialog" aria-modal="true" aria-label` on the drawer; body scroll lock; labelled
logo link and menu buttons.

---

## 6. Findings and changes made

### F-P3-1 (fixed) — no current-page indication in primary navigation

**Was:** the header and drawer had no `aria-current` and no visual active state anywhere. A
user landing from search had no way to see where they were in the nav; screen-reader users
received no `aria-current="page"` on any navigation link.

**Now:** `isCurrentPath(pathname, href)` in `header.tsx` marks exact routes and nested ones
(`/insights/<slug>` → `Insights`). Current bar links render a 1px rule under the label
(`after:` pseudo-element — zero layout shift) with `text-foreground`; the mega trigger
underlines when its landing page (`/about`) is current; menu items and drawer rows tint with
`bg-surface-overlay`. Every current link carries `aria-current="page"`.

**Composition untouched** — this satisfies §6.1's "verification" scope: attributes and
styling only, no label/href/grouping change.

### F-P3-2 (fixed → Phase 10) — keyboard focus management gaps

- Opening the mega menu with the keyboard does not move focus into the panel (APG's menu
  pattern expects focus on the first item); Escape closes it and returns nothing because
  focus never left the trigger — so no trap is violated, but the pattern is only partially
  implemented.
- The drawer declares `aria-modal="true"` but does not trap Tab or move initial focus into
  it; Tab can reach background content while open.

Both are real, both are deliberate deferrals: fixing focus management means restructuring
focus flow in `header.tsx`, which is beyond Phase 3's "verification only" scope and belongs
with **G13 (axe suite, Phase 10)**, where the fix can be regression-tested automatically.

> **Closed Phase 10:** the mega menu now moves focus to its first link on ArrowDown and
> returns it to the trigger on Escape (disclosure semantics, panel `role` removed); the
> drawer takes initial focus, traps Tab in both directions, and restores its opener on
> close. Covered by `a11y-axe.test.tsx` and a real-browser probe (10/10).

---

## 7. Gates

| Gate | Result |
|---|---|
| `npm run typecheck` | ✅ |
| `npm run lint` (`--max-warnings=0`) | ✅ |
| `npm test` | ✅ **84/84**, 14 files (78 prior + 6 new nav-invariant tests) |
| `npm run build` | ✅ 23 static pages |

## 8. Known deltas and deferrals

- **G1/G2 remain deferred** — `Solutions` and `Careers` labels ship only when real indexable
  routes exist; the new test guarantees they cannot be added earlier.
- **F-P3-2 focus management** → Phase 10 with the axe suite.
- **Sitemap/metadata verification** (G10, G11) → Phase 11; this phase only proved that nav
  hrefs resolve, not that sitemap entries do.
- **Visual-regression snapshots** remain stale (carried from Phase 2; `test:e2e` is not a
  gate).
- No copy changed in this phase; messaging work is Phase 4/6 per the gap register.
