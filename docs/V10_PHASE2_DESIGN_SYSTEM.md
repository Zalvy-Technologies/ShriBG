# V10 Phase 2 — Design System

**Status:** Complete
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` (gap register G4–G7, G10, G14)
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests 78/78 ✅ · build 23 pages ✅

---

## 1. Scope and method

Phase 2 was specified as "one design system across the site". The static audit of Phase 1
established that marketing surfaces were tokenized and the admin surface was not; it did not
establish whether the token system itself was sound.

Method for this phase:

1. **Diagnose against the built artifact, not the source.** A headless browser probe was run
   against the standalone production build, reading `getComputedStyle` for every token-backed
   utility class and for `:focus-visible`.
2. **Fix at the root before touching call sites.** The largest defect turned out to be in the
   token layer, not in any component.
3. **Migrate the admin surface mechanically, then review the output.** A codemod with
   pair-aware rules (so each `light`/`dark` pair collapses to exactly one target token) was run
   over 17 files, followed by a repo-wide verification scan and manual diff review.
4. **Verify by scanning for the defect class, not just the instances.** Every `bg-*`/`text-*`
   utility in `src` is now checked programmatically against the set of defined `--color-*` and
   `--text-*` tokens.

---

## 2. D-1 (critical) — the token → utility bridge was broken

### Diagnosis

`src/styles/tokens.css` defines `--token-*` values as **bare RGB triplets** (`240 241 243`),
intended for consumption as `rgb(var(--token-x))` — which is exactly how `base.css`,
`typography.css` and `motion.css` consume them.

The `@theme` block, however, aliased them straight through:

```css
--color-foreground: var(--token-foreground);   /* -> 240 241 243 — not a color */
```

Tailwind resolves `color: var(--color-foreground)` directly as a complete color value. A bare
triplet is invalid, so **the browser discarded the declaration**. Every utility built on a
`--color-*` alias was silently dead.

### Measured effect (browser probe, production build)

| Utility | Expected | Computed before |
|---|---|---|
| `text-foreground-muted` | `rgb(156,160,168)` | `rgb(240,241,243)` — inherited, hierarchy lost |
| `text-foreground-subtle` | `rgb(106,111,120)` | `rgb(240,241,243)` — inherited, hierarchy lost |
| `bg-surface` | `rgb(11,12,17)` | `rgba(0,0,0,0)` — transparent |
| `bg-surface-raised` | `rgb(16,18,24)` | `rgba(0,0,0,0)` — transparent |
| `bg-accent` (primary CTA fill) | `rgb(233,235,238)` | `rgba(0,0,0,0)` — CTAs were unfilled ghosts |
| `border-border` | `rgb(30,32,39)` | `rgb(240,241,243)` — borders rendered as text colour |
| `:focus-visible` box-shadow | 2px + 4px ring | `none` — **WCAG 2.4.7 failure, site-wide** |

One token, `--color-accent-subtle`, worked — because it alone already held a complete
`rgb(... / 0.08)` value. That exception was the proof of the root cause.

Blast radius: ~684 token-utility usages across `src`. The site still appeared plausible because
`base.css` sets body colours with `rgb(var(--token-…))` directly (correct), failed *text*
utilities inherited the correct body colour, and surface values are close to canvas values.

### Fix

All 21 triplet aliases in `@theme` now wrap their token:

```css
--color-foreground: rgb(var(--token-foreground));
--color-accent-subtle: var(--token-accent-subtle);   /* already complete — left unwrapped */
```

`--focus-ring` is defined in terms of `var(--color-canvas)`, so the focus ring self-healed with
the same change. No double-wrapping exists anywhere in `src` (verified by scan).

### Verification

| Check | Result |
|---|---|
| `text-foreground-muted` computed (dark) | `rgb(156,160,168)` ✅ |
| `text-foreground-subtle` computed (dark) | `rgb(106,111,120)` ✅ |
| `bg-surface` computed (dark) | `rgb(11,12,17)` ✅ |
| `bg-accent` computed (dark) | `rgb(233,235,238)` ✅ |
| `border-border` computed (dark) | `rgb(30,32,39)` ✅ |
| Light theme — all five above | `rgb(76,79,86)` / `rgb(128,131,138)` / `rgb(255,255,255)` / `rgb(17,18,22)` / `rgb(232,232,230)` ✅ |
| High-contrast theme — all five above | `rgb(220,220,220)` / `rgb(180,180,180)` / `rgb(10,10,10)` / `rgb(0,255,255)` / `rgb(150,150,150)` ✅ |
| `:focus-visible` box-shadow (dark) | `rgb(6,7,11) 0 0 0 2px, rgba(233,235,238,.7) 0 0 0 4px` ✅ |
| `:focus-visible` box-shadow (light) | `rgb(250,250,249) 0 0 0 2px, rgba(17,18,22,.7) 0 0 0 4px` ✅ |

Probe result: **0 failures across 3 themes + 2 focus-ring checks.**

---

## 3. D-2 — the `dark:` variant did not follow the site's theme contract

### Diagnosis

The site's theme contract is `data-theme` on `<html>` (`dark | light | high-contrast`), set by
`theme-init.js` before paint and maintained by `ThemeProvider`. There was no `@custom-variant`
declaration anywhere, so Tailwind v4's default applied: `dark:` compiled to
`@media (prefers-color-scheme: dark)`.

Two theme systems therefore disagreed on the same page — `dark:` followed the operating system
while everything else followed the toggle.

### Fix

```css
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));
```

### Verification (compiled CSS)

| Check | Before | After |
|---|---|---|
| `prefers-color-scheme: dark` occurrences | present | **0** |
| `.dark\:text-foreground-subtle` selector | media-scoped | `:where([data-theme=dark],[data-theme=dark] *)` ✅ |
| `.dark\:hover\:text-foreground` selector | media-scoped | `:where([data-theme=dark],[data-theme=dark] *):hover` ✅ |

Only one `dark:` utility remains in `src` (`src/app/admin/page.tsx:57`), and it is token-based
and now correctly bound to the toggle.

---

## 4. D-3 — undefined utilities: the same silent-drop defect at call sites

Scanning every `bg-*` / `text-*` / `border-*` / `ring-*` / `fill-*` / `stroke-*` / `shadow-*`
utility in `src` against the set of defined `--color-*` and `--text-*` tokens surfaced four
utilities that resolve to nothing. Each was invisible in review because an undefined utility
fails silently, exactly like D-1.

| Location | Was | Now | Effect of the defect |
|---|---|---|---|
| `src/app/admin/analytics/page.tsx:138` | `text-background` | `text-on-accent` | Active time-window pill rendered **label-less** |
| `src/components/ui/button.tsx:37` (secondary) | `hover:border-strong` | `hover:border-border-strong` | Secondary button hover had no border response |
| `src/components/admin/admin-sidebar.tsx:137` | `text-muted` | `text-foreground-muted` | Icon button colour fell back to inheritance |
| `src/app/admin/certificates/page.tsx:233` | `bg-success-subtle` | `bg-[rgb(var(--token-success)/0.08)]` | Success panel had no tint |

Two further defects were introduced and caught during this phase's own migration, both by the
same verification scan:

- **Prefix collision.** `bg-slate-50` is a substring of `bg-slate-500`; a naive replace produced
  `bg-surface-overlay0/10` in `src/app/admin/logs/page.tsx` and
  `src/app/admin/users/page.tsx`. Both corrected.
- **Invisible labels on solid fills.** Migrating `bg-indigo-600 … text-white` to
  `bg-accent … text-foreground` produced white-on-white in dark theme and black-on-black in
  light theme. 18 occurrences corrected to `text-accent-foreground`
  (the value used by `button.tsx` primary). Verified by a scan for *solid fill + matching text
  colour* pairs: **none remain**. Translucent fills (`bg-iris/10`, `bg-accent-subtle`,
  `bg-success/10`) correctly retain `text-foreground`.
- **Sidebar badge on the active row.** `admin-sidebar.tsx` renders each nav badge with
  `bg-accent/10 text-accent border-accent/20`. On an *active* row — which is a solid
  `bg-accent` fill — the label was `text-accent` on `bg-accent`: invisible in both themes.
  The class was present at HEAD but latent, because before D-1 both the row fill and
  `text-accent` were dead declarations. The badge now inverts on the active row
  (`bg-on-accent/15 text-on-accent border-on-accent/25`) and keeps its static colour
  otherwise. Verified by screenshot on `/admin/ai` and `/admin/logs` in dark theme.

---

## 5. D-4 — dead `prose` classes on the legal pages

`src/app/(marketing)/legal/{dpa,privacy,terms}/page.tsx` carried
`prose prose-zinc dark:prose-invert`. @tailwindcss/typography is not installed; the built CSS
contained **zero** `.prose` rules, so the classes were inert and their `dark:` half was one of
the few non-admin `dark:` usages in the codebase. Removed. Typography on those pages is carried
by the explicit `t-h2` / `t-h3` / `t-body` / `t-muted` / `t-caption` classes already present,
and renders unchanged (verified by screenshot).

---

## 6. D-5 — admin palette migration

### Decision

Recorded during Phase 2: **migrate the admin surface to tokens** rather than document the split
as an accepted delta. Rationale — the raw palette was the reason `dark:` was needed at all, and
the admin layout (`bg-canvas text-foreground`) was already tokenized, so the split was internal
to the admin surface and produced no deliberate benefit.

### Scale

771 raw-palette occurrences across 15 files before migration; **0 remain** (verified by
repo-wide scan; the only survivors are `src/__tests__/unit/cn.test.ts`, which uses
`text-blue-500` / `text-red-500` as arbitrary `twMerge` fixtures, and `dark:` / `light:` keys in
`src/lib/certificates/generator.ts`, which are QRCode library API parameters).

Migration was performed by a codemod with **pair-aware exact rules**: all 95 distinct
`dark:`-bearing class strings were mapped as whole strings, so each light/dark pair collapses to
exactly one target token instead of leaving two competing declarations. 142 exact-string and
270 token-level replacements, followed by manual review.

### Conventions established (normative for later phases)

Taken from the three already-tokenized admin pages (`analytics`, `applications`, `certificates`)
so the migration converges on existing practice rather than inventing a new one.

| Role | Token |
|---|---|
| Page / card surface | `bg-surface`, `border-border`, `rounded-2xl` |
| Recessed well (inputs, chips, table headers) | `bg-surface-overlay` |
| Well hover / stronger rule | `hover:bg-border`, `border-border-strong` |
| Primary text | `text-foreground` |
| Secondary text | `text-foreground-muted` |
| Tertiary / labels / axis | `text-foreground-subtle` |
| Divider | `border-border`, `divide-border` |
| Modal scrim | `bg-surface-overlay/80 backdrop-blur-sm` |
| **Primary button** (solid fill) | `bg-accent text-accent-foreground` + `shadow-accent/20` |
| Primary button hover | `hover:brightness-105` |
| **Signal** (badge, chip, link, active text) | `text-iris`, `bg-iris/10`, `border-iris/20` |
| Focus ring | `focus:border-accent focus:ring-accent/40` |
| Status | `success` / `warning` / `danger` / `info` at the same alphas |
| Chart series | `stroke-iris` (primary), `stroke-accent` (secondary) |

**The indigo split is deliberate:** solid indigo was a *button fill* → `accent`; translucent
indigo and indigo text were *signal* → `iris`. This matches `admin-sidebar.tsx`
(`bg-accent text-on-accent` for active, `bg-iris/10 text-iris border-iris/20` for badges) and the
brand rule that blue appears only as a signal.

### Palette mapping

| Raw | Token |
|---|---|
| `slate-900/800/200/100` text | `text-foreground` |
| `slate-700/600` text | `text-foreground-muted` |
| `slate-500/400/300` text | `text-foreground-subtle` |
| `bg-white`, `bg-slate-900`, `bg-slate-950` | `bg-surface`, `bg-surface-raised` |
| `bg-slate-50`, `bg-slate-100` | `bg-surface-overlay` |
| `bg-slate-200` | `bg-border` |
| `border-slate-100/200/700/800` | `border-border` |
| `border-slate-300` | `border-border-strong` |
| `indigo-600` (solid) | `bg-accent` + `text-accent-foreground` |
| `indigo-*` (tint/text/border) | `iris` |
| `emerald-*` | `success` |
| `rose-*` | `danger` |
| `amber-*` | `warning` |
| `cyan-*` | `info` |
| `purple-*` | `iris` |
| `dark:` halves | removed (base token is already theme-aware) |

---

## 7. D-6 — hardcoded colour outside the token system

| Location | Was | Now |
|---|---|---|
| `src/app/global-error.tsx` | `bg-black`, `text-white`, `neutral-*`, `red-500`, `bg-white text-black` | `bg-canvas text-foreground`, `border-border bg-surface`, `bg-danger/10 text-danger`, `bg-accent text-accent-foreground` |
| `src/components/layout/header.tsx` | `border-white/[0.06]`, `rgb(255_255_255/0.04)`, `rgb(0_0_0/0.35)` | `border-hairline`, `var(--token-hairline)`, `rgb(var(--token-shadow-rgb)/0.35)` |
| `src/components/sections/hero.tsx` | `bg-black/10`, `bg-white/[0.03]`, `border-white/[0.06]` | `rgb(var(--token-canvas)/0.10)`, `bg-surface-raised/40`, `border-hairline` |
| `src/components/ui/glass-card.tsx` | `border-white/[0.06]`, `hover:border-white/[0.11]` | `border-hairline`, `hover:border-inset-hi` |
| `src/app/(marketing)/verify/verify-tool.tsx` | `bg-black/60`, `border-white/10`, `bg-white/10`, `text-black` | `rgb(var(--token-canvas)/0.6)`, `border-hairline`, `bg-foreground/10`, `text-accent-foreground` |
| `src/components/admin/charts.tsx` | `stroke="#6366f1"`, `stroke="#06b6d4"`, `stopColor="#6366f1"`, `fill-white stroke-indigo-600` | `stroke-iris`, `stroke-accent`, `style={{stopColor: rgb(var(--token-iris))}}`, `fill-surface stroke-iris` |

Two new utility aliases were exposed from existing, previously unused tokens:
`--color-hairline` and `--color-inset-hi` (both already complete `rgb(...)` values).

The chart legend mismatch was resolved in the same pass: the caption and legend swatch in
`src/app/admin/page.tsx` both said *Accent* while the series was drawn in hardcoded cyan. The
series now uses `stroke-accent`, making code, legend and caption agree.

**Deliberately not tokenized:** inline HTML in `src/lib/email/templates.ts` and the QRCode
colour keys in `src/lib/certificates/generator.ts`. Email clients and the QRCode library do not
resolve CSS custom properties; these are format constraints, not oversights.

---

## 8. Verification summary

| Gate | Result |
|---|---|
| `npm run typecheck` | ✅ |
| `npm run lint` (`--max-warnings=0`) | ✅ |
| `npm test` | ✅ 78/78, 13 files |
| `npm run build` | ✅ 23 static pages, all routes |

Supplementary verification performed for this phase:

| Check | Result |
|---|---|
| Token probe, 3 themes + focus ring | 0 failures |
| Compiled CSS: `--color-*` aliases wrapped | ✅ |
| Compiled CSS: `--focus-ring` valid | ✅ |
| Compiled CSS: `prefers-color-scheme: dark` | 0 occurrences |
| Compiled CSS: `.prose` rules | 0 occurrences |
| `src` scan: undefined color utilities | 0 |
| `src` scan: solid fill + matching text colour | 0 |
| `src` scan: raw slate/indigo/emerald/rose/amber/cyan/purple class tokens | 0 (excluding test fixtures) |
| Visual pass — home, verify, legal (light), admin analytics/ai/settings/notifications/users/logs | renders correctly in dark and light |

---

## 9. Known deltas and deferrals

- **Visual-regression snapshots are stale.** `e2e/visual-regression.spec.ts-snapshots/` predates
  these fixes; the token repair changes rendering by design. `npm run test:e2e` is not one of the
  four gates and was not run. Snapshots should be regenerated deliberately in a later phase
  rather than updated to match unreviewed output.
- **`--shadow-inner` and `--shadow-premium-card`** still contain a hardcoded
  `rgb(255 255 255 / …)` inset highlight. In light theme that highlight is a no-op rather than a
  defect. Left unchanged to avoid an unreviewed shift in card elevation; candidates for Phase 3.
- **`group-hover:r-6`** in `src/components/admin/charts.tsx` is not a Tailwind utility and
  generates nothing. Harmless dead class; noted rather than removed, since the intended SVG
  behaviour needs a product decision.
- **Email template HTML** carries raw hex (`#0f172a`, `#6366f1`, `#10b981`) by necessity.
- **Admin authentication.** The admin surface rendered without a session in the local standalone
  build, which is how this phase was able to screenshot it. Whether that is intended is a
  Phase 11/12 question, not a design-system one.
