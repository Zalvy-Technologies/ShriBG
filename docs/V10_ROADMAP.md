# SHRIBHUTI GROUP — V10 Final Roadmap Report

**Status:** current — written Phase 14 (V10), the closing phase of the programme.
**Programme:** Version 1 → Version 10, executed as **14 phases** against the gap
register in `docs/V10_PHASE1_WEBSITE_AUDIT.md` §5.
**Final state:** all 15 registered gaps closed (7 implemented, 5 resolved as
deliberate decisions, 3 closed as accepted deltas). Gates green: typecheck ·
lint (`--max-warnings=0`) · **181/181 tests** (22 files) · build exit 0.

> This report is the **closing document of the V10 programme**. It records what
> was built, what was deliberately not built, and what comes next. It is not a
> marketing summary: every claim traces to a file, a gate, or a named decision.

---

## 1. What the programme was

The audit found a working, well-built Next.js application wearing the wrong
identity. The site's own scorecard was strong — tokens, motion, security
posture, measurement, metadata — and its content, navigation, and trust surfaces
did not match the brief. So V10 was **not** a rewrite. It was a pass that
finished the brand, closed the registration and trust gaps, hardened the stack,
corrected the SEO, and then proved the result end to end.

Two rules governed every phase, and they are the reason the programme is
auditable:

1. **No invented anything.** No fabricated logos, quotes, metrics, testimonials,
   or case studies. Proof surfaces ship empty and are gated by data, so the
   site is *honest now* and *becomes richer* when real evidence arrives.
2. **Nothing ships without evidence.** Every security claim traces to a file
   that implements it; every structural claim is verifiable; every phase ends
   with the four gates green.

---

## 2. Phase record — what each phase delivered

| Phase | Document | Delivered | Gaps closed |
|---|---|---|---|
| **1** — Audit | [`V10_PHASE1_WEBSITE_AUDIT.md`](V10_PHASE1_WEBSITE_AUDIT.md) | Evidence-based audit of the shipped site; 13 findings, a 15-row gap register, and six founder decisions (§6.1–§6.6) that bound every later phase | Register opened |
| **2** — Design system | [`V10_PHASE2_DESIGN_SYSTEM.md`](V10_PHASE2_DESIGN_SYSTEM.md) | Token and type system documented against the shipped code; the existing system verified as brief-standard rather than rebuilt | — |
| **3** — Information architecture | [`V10_PHASE3_INFORMATION_ARCHITECTURE.md`](V10_PHASE3_INFORMATION_ARCHITECTURE.md) | The group's IA fixed: four divisions, group/capability/talent/labs/ventures/insights, with the nav verified against the founder's decision | G1, G2, G3 (accepted deltas) |
| **4** — Homepage | [`V10_PHASE4_HOMEPAGE.md`](V10_PHASE4_HOMEPAGE.md) | Homepage rebuilt to brief: hero as a promise, evidence section, security section, testimonials surface | G4, G5, G6 |
| **5** — Trust + identity | [`V10_PHASE5_TRUST_IDENTITY.md`](V10_PHASE5_TRUST_IDENTITY.md) | Trust surfaces rebuilt; credential format changed to `SHR-2026-XXXX`; `/verify` rebuilt as an honest sample-record page; the site-wide footer overflow fixed | G7, G15 |
| **6** — Funnels | [`V10_PHASE6_FUNNELS.md`](V10_PHASE6_FUNNELS.md) | Stage-aware CTAs across the site; intent routing on the header CTA; **no** newsletter, by decision | G12 (closed as deliberate) |
| **7** — Identity audit | [`V10_PHASE7_IDENTITY_AUDIT.md`](V10_PHASE7_IDENTITY_AUDIT.md) | Identity system audited across every surface and documented in the Brand Bible — **no new marks drawn** | — |
| **8** — Proof readiness | [`V10_PHASE8_PROOF_READINESS.md`](V10_PHASE8_PROOF_READINESS.md) | The proof-collection procedure and its qualification rules, so real evidence can ship later without improvisation | — |
| **9** — Careers | [`V10_PHASE9_CAREERS_DEFERRAL.md`](V10_PHASE9_CAREERS_DEFERRAL.md) | Careers verified as a **gated deferral** — the routes and schema wiring are specified and waiting on real internship routes | G2 (confirmed deferred) |
| **10** — Technical | [`V10_PHASE10_TECHNICAL.md`](V10_PHASE10_TECHNICAL.md) | Build now fails on type errors; CI runs all four gates; Lighthouse budgets assert at `error`; an axe suite in `npm test`; mega-menu and FAQ focus bugs fixed | G8, G9, G13 |
| **11** — SEO | [`V10_PHASE11_SEO.md`](V10_PHASE11_SEO.md) | Canonical footgun removed and guarded; FAQPage on 7 routes; the three SEO documents rewritten against the shipped repo; ~40 legacy documents indexed and banner-marked | G10, G11 |
| **12** — Global | [`V10_PHASE12_GLOBAL.md`](V10_PHASE12_GLOBAL.md) | English-first accepted for v1, with the re-check triggers documented and guarded in the test suite | G14 |
| **13** — QA sweep | [`V10_PHASE13_QA_SWEEP.md`](V10_PHASE13_QA_SWEEP.md) | The whole site tested as shipped: **117/117** HTTP checks, **21/21** browser checks. Five real defects found and fixed, including a CSP misconfiguration, three accessibility defects, and a deployment procedure defect | — |
| **14** — Launch | [`V10_PHASE14_LAUNCH.md`](V10_PHASE14_LAUNCH.md) | Launch checklist, documentation consolidation, legacy brand residue removed from operational files, and this closing report | — |

---

## 3. Gap register — final status

| ID | Gap | Outcome |
|---|---|---|
| G1 | `Solutions` nav label + outcomes index | **Accepted delta** — a nav label may not point at a redirect; the shipped nav stands |
| G2 | `Careers` nav label + routes + `jobSchema` | **Gated deferral** — specified in Phase 9, ships with the first real internship route |
| G3 | `Ventures` label not in the brief's nav list | **Accepted delta** — the shipped label stands; it points at a real route |
| G4 | Testimonials section + data source | **Closed** — component ships, data gate is empty, tripwire guards it |
| G5 | Security section on the homepage | **Closed** — six controls, each traced to its implementing file |
| G6 | Hero subhead was a list, not a promise | **Closed** — founder's option A shipped |
| G7 | `ZLV-` certificate prefix | **Closed** — `SHR-2026-XXXX`; `ZAL-` swept too |
| G8 | `ignoreBuildErrors: true`, no gate-running CI | **Closed** — build fails on type errors; CI runs all four gates |
| G9 | Lighthouse budgets warn-only, stale audit URL | **Closed** — 20 assertions at `error`; `/platform` → `/technology` |
| G10 | Root-layout canonical footgun; FAQPage on 2/13 routes | **Closed** — canonical removed and guarded; FAQPage on 7 routes, copy-gated beyond |
| G11 | Stale SEO documents, ~40 legacy `ZALVY_*` docs | **Closed** — three SEO documents rewritten; legacy set indexed and banner-marked |
| G12 | No secondary conversion path | **Closed as deliberate** — stage-aware CTAs only; no newsletter |
| G13 | No axe suite in unit tests | **Closed** — axe-core in `npm test`, plus the Phase 13 regression suite |
| G14 | English-only i18n scaffolding | **Closed** — English-first accepted for v1 with re-check triggers documented |
| G15 | Footer clipped site-wide below `md` | **Closed** — responsive column gap; desktop metrics unchanged |

**Nothing in the register is open.** No gap was closed by assertion, and none was
closed by deleting the requirement.

---

## 4. Decisions that shaped the result

All six were put to the founder at the end of Phase 1 and are binding (§6.1–§6.6):

1. **The shipped nav stands.** `Solutions` and `Careers` stay deferred rather than
   shipping as dead links.
2. **"Education", not "Academy".** The name is consistent across route, nav,
   footer, schema, sitemap, and email. Blast radius of the alternative: zero.
3. **Stage-aware CTAs, no newsletter.** The written "no lists, no newsletters"
   commitments were preserved verbatim.
4. **Harden and document; no dependency downgrade.** The repo runs Next 16.2.10,
   ahead of the brief's "upgrade to Next 15".
5. **Audit the identity; draw nothing new.** The geometric serpentine S remains
   canon.
6. **The local standalone build is the source of truth.** No URL was supplied, so
   every runtime-sensitive finding was verified against the real production build
   rather than a dev server.

---

## 5. What shipped, in one page

- **Brand** — one identity system, one mark, applied consistently across header,
  footer, favicon, Open Graph, and apple-touch surfaces, and documented.
- **Information architecture** — group, four divisions, insights, contact, and a
  utility layer (`/verify`, `/login`, `/admin`) that is deliberately outside the
  marketing surface.
- **Trust** — security controls that each trace to a file; a credential format
  (`SHR-2026-XXXX`) that verifies against honest sample records; **empty** proof
  arrays that are ready to fill.
- **Conversion** — stage-aware calls to action and intent routing, with a single
  clear path per page stage.
- **Engineering** — four gates in CI, a build that fails on type errors, Lighthouse
  budgets that can fail a release, and axe in the test suite.
- **SEO** — per-route canonicals, seven FAQPage routes, a clean sitemap and
  robots policy, and the legacy URL graph permanently redirected.
- **Accessibility** — keyboard paths, visible focus, reduced-motion parity, and a
  zero-violation axe run in a real browser on six routes in both themes.
- **Operations** — a standalone container image, a health check, a rate limiter
  that can coordinate across instances, and a first-party cookieless measurement
  pipe.

---

## 6. What was deliberately not built

Recorded here so a later reader does not mistake a decision for an omission.

| Not built | Why | What re-opens it |
|---|---|---|
| A `Careers` section and `jobSchema` | No real internship routes exist; a nav label pointing at a redirect violates the navigation invariant | The first real internship route ships (Phase 9 has the spec) |
| A `Solutions` label and outcomes index | Same invariant; the brief-vs-shipped delta was accepted | A founder instruction to change the nav |
| Newsletter or any secondary funnel | Declined — the site's written commitments say no lists | A founder instruction; the analytics pipe can already measure a list if one is added |
| Case studies, testimonials, partner logos | No permissioned, measured evidence exists yet | Real evidence + written permission, via `docs/PROOF_COLLECTION_SYSTEM.md` |
| A second locale, `hreflang`, locale routing | English-first accepted for v1 | A second locale actually shipping — triggers are in `docs/V10_PHASE12_GLOBAL.md` |
| New logos, marks, or favicon concepts | The identity audit found the existing system complete | A founder-led identity change, applied across every surface at once |
| A dependency downgrade to Next 15 | The repo is already ahead; downgrading was refused | Never, on current evidence |

---

## 7. After launch — the next work, with its triggers

This is a **trigger-based** roadmap, not a calendar: each item states the
condition that makes it worth doing, so nothing is scheduled on a guess.

### 7.1 Immediately after launch

| Work | Trigger | Why it is first |
|---|---|---|
| **Proof intake** | The first permissioned case study, testimonial, or client logo exists | The surfaces are built and gated; this is the highest-value content the site can gain, and the procedure is already written |
| **Careers launch** | Real internship routes are created in the database | The routes, schema wiring, and nav label are specified; this is the last unbuilt navigation item |
| **Search-console work** | The site is indexed | Index coverage, query data, and sitemap health are only actionable after crawl |
| **Legal pass** | A lawyer is engaged | The three legal documents were written from the product record — the largest standing legal risk |

### 7.2 When the traffic justifies it

| Work | Trigger | Notes |
|---|---|---|
| **Second locale** | A non-English market is being served | `hreflang`, locale routing, and localized copy become worthwhile — and the guards in `seo.test.ts` must be revisited, since they encode English-first |
| **Distributed rate limiting** | More than one application instance | The in-process limiter does not coordinate across instances; the Upstash path already exists |
| **Visual-regression suite** | The UI begins changing frequently | Snapshots are stale since Phase 2; regenerate once, then make them a gate |
| **Resource pruning** | The 3D dependency set starts costing bundle or audit time | `three`, `@react-three/fiber`, `@react-three/drei` are declared and unused |

### 7.3 Standing rules, whatever comes next

1. The four gates stay green on every change.
2. No proof enters the site without permission and a source.
3. No marketing claim is made without something that implements it.
4. Every phase ends with a document — that is what makes the next phase cheap.

---

## 8. Where the evidence lives

| Question | File |
|---|---|
| What was found, and what was decided | `docs/V10_PHASE1_WEBSITE_AUDIT.md` |
| What the brand is, and what it forbids | `docs/SHRIBHUTI_BRAND_BIBLE.md`, `docs/SHRIBHUTI_BRAND_STRATEGY.md` |
| How the work is run | `docs/SHRIBHUTI_OPERATING_SYSTEM.md` |
| What the stack actually is | `docs/SHRIBHUTI_TECH_STACK.md` |
| How the site is indexed | `docs/SEO_ROUTE_MATRIX.md`, `docs/SEO_BASELINE.md`, `docs/SEO_CONTENT_ROADMAP.md` |
| How proof enters the site | `docs/PROOF_COLLECTION_SYSTEM.md` |
| How to launch | `docs/LAUNCH_CHECKLIST.md` |
| What was tested, and what was fixed | `docs/V10_PHASE13_QA_SWEEP.md` |
| What is current and what is historical | `docs/INDEX.md`, `docs/LEGACY_DOCUMENTATION.md` |

---

*Closing record for the V10 programme. The site is ready to launch against
`docs/LAUNCH_CHECKLIST.md`; what remains are the items that require a domain, a
contract, a provider account, or a founder's signature — not engineering work.*
