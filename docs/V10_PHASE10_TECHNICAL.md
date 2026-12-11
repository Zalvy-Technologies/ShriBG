# V10 Phase 10 — Technical Hardening

**Status:** Complete
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` §3.8–§3.10 (F-H/F-I/F-J), §6.4 decision
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests **146/146** ✅ · build EXIT=0 ✅
**Browser probe:** 10/10 (F-P3-2 focus management, real Chromium)

---

## 1. Scope

§6.4 resolved Phase 10 as: fix the technical findings G8, G9, G13, **document the actual
stack, downgrade nothing**. F-P3-2 (mega-menu/drawer focus management, registered in
Phase 3) was deferred to this phase specifically so the axe suite could regression-test
the fix — both landed here.

Files changed: `next.config.ts`, `lighthouserc.json`, `.github/workflows/ci.yml` (new),
`src/components/layout/header.tsx`, `src/components/sections/faq-block.tsx`,
`src/__tests__/components/a11y-axe.test.tsx` (new), `docs/SHRIBHUTI_TECH_STACK.md` (new).

---

## 2. G8 — build enforcement + CI

| Before | After |
|---|---|
| `typescript: { ignoreBuildErrors: true }` (`next.config.ts:26`) — `next build` passed type errors | `ignoreBuildErrors: false` — the build itself now fails on type errors, so a deploy that only runs `build` is still type-gated |
| `.github/workflows/` had lighthouse/load-test/visual-regression only — the four release gates ran by hand | **`.github/workflows/ci.yml`** runs `npm ci` → typecheck → lint → test → build on every push and PR, in the same order as locally |

Verified: the first build with enforcement enabled exited 0 (the codebase was already
type-clean, so this is a guardrail, not a fix).

## 3. G9 — Lighthouse budgets enforced, routes refreshed

- **All 20 assertions promoted `"warn"` → `"error"`** — same thresholds, now blocking.
  Category floors (perf ≥0.8, a11y/BP/SEO ≥0.9) and metric budgets (LCP ≤4000ms,
  CLS ≤0.2, TBT-class budgets, byte weight ≤2.5MB, etc.) are unchanged; only the
  consequence changed.
- **`http://localhost:3000/platform` → `/technology`** — the stale label no longer scores
  a redirect target under a retired route name. URL list: `/`, `/technology`, `/contact`,
  `/about`, `/verify`.
- `lighthouse.yml` needed no edit — it already points at `lighthouserc.json`, and its
  `npm run build` step is now type-safe via G8.

## 4. G13 — axe suite in `npm test`

New `src/__tests__/components/a11y-axe.test.tsx` — **11 tests, axe-core 4.14.1** (added
as a devDependency), WCAG 2.0/2.1/2.2 A+AA tags, `color-contrast` disabled (jsdom cannot
compute rendered colours; contrast is covered by the now error-level Lighthouse budget).

**Static surfaces (6):** header closed · header with mega panel open · header with drawer
open · footer · contact form · FAQ block — each asserts **zero violations**.

**Keyboard behaviour (5)** — the F-P3-2 regression net:

| Behaviour | Covered |
|---|---|
| ArrowDown opens mega panel, focus lands on first link | ✅ jsdom + browser |
| Escape closes panel, focus returns to trigger | ✅ jsdom + browser |
| Enter toggles, focus stays on trigger | ✅ jsdom + browser |
| ArrowDown/ArrowUp roam panel links, wrap at both ends | ✅ jsdom + browser |
| Drawer: initial focus into dialog; Tab wraps both directions; Escape restores opener | ✅ jsdom + browser |

The suite runs inside the standard `npm test` gate — a11y regressions now fail CI, not
just the periodic Lighthouse job.

## 5. F-P3-2 — focus management fix (`header.tsx`)

**Mega menu — partial menu pattern → complete disclosure pattern.** The shipped trigger
was a plain button (`aria-expanded`/`aria-controls`) but the panel declared `role="menu"`
with `role="menuitem"` links and no menu keyboard support — an ARIA claim the code didn't
honour, and axe's `aria-required-children` surface. The panel now uses disclosure
semantics (the pattern the trigger already implied):

- trigger: `aria-haspopup` removed; **Enter/Space toggles** (focus stays), **ArrowDown
  opens and moves focus to the first link**;
- panel: `role="menu"`/`aria-label` removed; `onKeyDown` roves **ArrowDown/ArrowUp/Home/End**
  across links with wrap;
- **Escape** (global handler): closes and — only when focus is actually inside the panel —
  returns focus to the trigger addressed via its own `aria-controls` (hover-opened panels
  never steal focus).

**Drawer — `aria-modal` made behavioural.** The dialog now takes **initial focus on
mount**, **traps Tab in both directions** (dialog → first → … → last → dialog, backdrop
excluded via `tabindex="-1"`), and **close always restores the hamburger** that opened it
(both Escape and button/backdrop paths go through one `closeMobile`). The drawer's inner
`<header>` became a `<div>` — a second `banner` landmark nested inside the site header
was semantic noise.

**One environment lesson:** focus-on-open was first implemented with `requestAnimationFrame`
 — in headless/background renderers rAF is throttled to ~700ms, stranding keyboard focus
on the trigger. The shipped code uses a **microtask + bounded timeout retry** (no frame
dependency), verified in real Chromium.

## 6. Side fix — FAQ definition list (axe `definition-list`/`dlitem`)

The first axe run caught a real markup defect: `FAQBlock` wrapped each `dt`/`dd` pair in
**two** nested divs (`Reveal` + grid div) inside `<dl>`. HTML permits one div level per
group; two breaks the definition-list contract. The grid/border styles moved onto the
`Reveal` element itself — one div level, identical rendered layout, violation gone.
(Covered by the axe suite and a DOM-shape probe assertion.)

## 7. Stack documentation (§6.4)

New **`docs/SHRIBHUTI_TECH_STACK.md`** records the stack as shipped: runtime (Node ≥20.11,
Next 16.2.10 / React 19.2.7 / TS 5.9.3 — ahead of the brief's "Next 15", nothing
downgraded), rendering/styling, data/services, the four gates + supporting workflows,
file-traced security posture, and an honest inventory note that `three` /
`@react-three/*` are declared but unused. Plus known environment notes (standalone
server invocation, local-DB fallback).

## 8. Gates and probe

| Gate | Result |
|---|---|
| `npm run typecheck` | ✅ exit 0 |
| `npm run lint` (`--max-warnings=0`) | ✅ exit 0 |
| `npm test` | ✅ **146/146**, 20 files (+11 axe) |
| `npm run build` | ✅ exit 0 — **first build with `ignoreBuildErrors: false`** |

Browser probe (standalone build, port 3199, real Chromium, **10/10**): mega
ArrowDown→focus→roam→wrap, Escape restore, Enter toggle, drawer initial focus, 30×Tab
never escaping the dialog, Shift+Tab wrap, Escape restore, FAQ `dl` shape. Temp probe
scripts deleted; server stopped; port free.

## 9. Deferrals

- **Lighthouse's own run** needs Chrome + a served build in CI — config is fixed and
  error-level; the workflow executes it on GitHub, not locally.
- **Visual-regression snapshots** remain stale (carried since Phase 2; `test:e2e` is not
  a gate).
- **Unused `three`/`@react-three/*` dependencies** — documented in the stack doc as
  candidates for a future prune; §6.4 authorises documentation, not dependency churn.
- All changes remain **uncommitted** per instruction.
