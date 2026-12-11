# V10 Phase 13 — Full-Site QA Sweep

**Status:** Complete
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` (all phases 1–12 closed)
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests **181/181** (22 files) ✅ · build EXIT=0 ✅
**Sweeps:** HTTP **117/117** · browser **21/21** (real Chromium, standalone build)

---

## 1. Scope

Phases 2–12 changed the site in layers; this phase tests the **whole surface as
shipped** — every route, every redirect, every interactive surface, and the
cross-phase consistency of the result. No new features, no new routes: the sweep
finds defects and closes them.

Four layers were executed against the standalone production build:

| Layer | Method | Result |
|---|---|---|
| **HTTP** | 16 sitemap URLs × (status, own-path canonical, brand title, parseable JSON-LD, exactly one `h1`, OG image) + 13 legacy redirects + trailing-slash + 404 + noindex surfaces + `robots.txt` + `sitemap.xml` | 117/117 |
| **Browser** | Console/page-error health on 11 routes · live axe (WCAG 2.0–2.2 AA) on 6 routes + dark theme · reduced-motion visibility · keyboard tab order | 21/21 after fixes |
| **Static** | Voice bans, exclamation marks, emoji, ZALVY strings, credential prefixes, proof-data gating, gap-register status, phase-doc presence | clean |
| **Regression** | New `src/__tests__/components/qa-sweep.test.tsx` — 8 tests locking the fixes below | green |

---

## 2. Defects found and fixed

The browser layer found **five real defects** that the jsdom axe suite of Phase 10
could not see (jsdom computes no rendered text and no layout, so both the
"label in name" rule and the list-structure rule are invisible to it).

### F-1 — `label-content-name-mismatch` on the logo links (serious, all routes)

The wordmark rendered as **one run-together token**: the two lines (`SHRIBHUTI`,
`GROUP`) had no whitespace between them in the DOM, so the visible text was
`SHRIBHUTIGROUP` — which cannot match any accessible name, since axe compares
word sequences. Every page failed.

**Fix:** a whitespace text node between the two wordmark lines in `logo.tsx`
(whitespace-only text in a flex container is not rendered, so the layout is
unchanged — verified: both lines still 88×15 and 88×8 at the same offsets), and
the header/footer link labels aligned to `SHRIBHUTI GROUP — home`.

### F-2 — `label-content-name-mismatch` on the hero "group plate" (serious, home)

The plate's `aria-label` ("Shribhuti Group — four divisions, one standard")
**omitted the plate's visible proof text**, so a screen-reader user and a sighted
user got different labels for the same link.

**Fix:** the `aria-label` was removed. The accessible name now comes from the
link's content, prefixed by a visually-hidden `Our Companies — ` so the
destination is stated first. The plate's own text follows:
*"Our Companies — Shribhuti Group EST. 2024 04 Divisions 01 Engineering standard
100% Credentials verifiable"*.

### F-3 — `list` / `listitem` violations on `/education` and `/labs` (serious)

A `Reveal` wrapper rendered a `<div>` between `<ul>` and its `<li>` children, so
the items were not list items at all — and the lists announced as empty.

**Fix:** `Reveal as="li"` with the item classes moved onto the wrapper — the
pattern already used by the six other lists on those pages. Verified at runtime:
every list on both pages now reports zero stray `<li>`.

### F-4 — run-together read-out text (defect, home + all logo surfaces)

Adjacent spans with no whitespace read as one string: `Shribhuti GroupEST. 2024`,
`04 Divisions01 Engineering standard100% Credentials verifiable`.

**Fix:** whitespace text nodes between the plate's rows and between the wordmark
lines. Whitespace-only text in a flex container renders nothing — layout metrics
are unchanged (plate still 392×490, proof rows still 49px each at the same
offsets) — but the read-out is now correctly separated.

### F-5 — CSP report-only misconfiguration (error on every page load)

`Content-Security-Policy-Report-Only` was built from the enforcing CSP, which
includes `upgrade-insecure-requests` — an **enforcing-only directive**. The
browser logged an error on every page load.

**Fix (`src/proxy.ts`):** the report-only variant now drops that directive and
keeps the rest plus `report-uri`. Console is now clean on all 11 routes.

---

## 3. Deployment finding (not a code defect — a procedure defect)

The standalone build serves `public/` from `.next/standalone/public/`, which Next
does **not** create. Our local serve procedure copied `.next/static` but not
`public/` — so every asset 404'd, including `/scripts/theme-init.js` (the
pre-hydration theme resolver). The browser sweep caught it as a console error and
a MIME-type refusal on all 11 routes.

**Fix:** the serve procedure now copies both (`.next/static` **and** `public/`).
This is now documented in `docs/SHRIBHUTI_TECH_STACK.md` — a deployment that
follows the common "copy `.next/static`" advice alone would serve a site with a
broken theme resolver and missing icons.

---

## 4. Static consistency checks (all clean)

| Check | Result |
|---|---|
| Banned marketing words (passionate, cutting-edge, revolutionize, synergy, world-class, disrupt) | None in visitor-facing copy — only in the two test files that ban them, plus one admin mock applicant letter |
| Exclamation marks in marketing pages | None (only `!` operators in code) |
| Emoji in components | None |
| `ZALVY` / `ZLV-` / `ZAL-` in `src/` | None outside the negative tests that assert their absence |
| Credential format | `SHR-2026-XXXX` everywhere |
| Proof data gating | `CASE_STUDIES`, `PARTNER_LOGOS`, `TESTIMONIALS` all still `[]` — no invented proof |
| Gap register | All 15 gaps closed |
| Phase records | `V10_PHASE1` … `V10_PHASE12` present |
| Non-Latin script in `src/` | None |

---

## 5. What the sweeps could not check

- **Live deployment** — `[PASTE WEBSITE URL]` never supplied; §6.6 keeps the local
  standalone build as source of truth.
- **Colour contrast** — axe in a real browser *does* compute contrast, and it
  passed on all scanned routes in both themes; the jsdom suite still cannot.
- **Visual regression snapshots** — stale since Phase 2; `test:e2e` is not a gate.
  Layout was verified by DOM metrics instead (the numbers recorded in §2).
- **Assistive-technology behaviour** — the sweep reasons from the accessibility
  tree and axe rules; a manual screen-reader pass remains the gold standard.

---

## 6. Gates

| Gate | Result |
|---|---|
| `npm run typecheck` | ✅ exit 0 |
| `npm run lint` (`--max-warnings=0`) | ✅ exit 0 |
| `npm test` | ✅ **181/181**, 22 files (+8 `qa-sweep.test.tsx`) |
| `npm run build` | ✅ exit 0 |

Both sweeps re-run against the final build: HTTP **117/117**, browser **21/21**.
Server stopped, port free, all temp scripts removed from the repo root.
All changes remain **uncommitted** per instruction.
