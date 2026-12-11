> **Historical document (pre-V10 plan).** Superseded by the V10 programme — the gap
> register in `docs/V10_PHASE1_WEBSITE_AUDIT.md` and the `V10_PHASE*` records are current.
> Index: `docs/INDEX.md`.

# SHRIBHUTI GROUP — Website Audit & Redesign Masterplan

> **Deliverable:** full-surface audit + restructure plan at enterprise-agency standard.
> **Scope:** every published route in `src/app/(marketing)`, shared chrome, navigation, copy, motion, SEO.
> **Constraint:** Next.js + TypeScript + Tailwind + shadcn + motion; typecheck/lint/tests/build stay green;
> accessibility and `prefers-reduced-motion` parity preserved.
> **Status:** plan — implementation gated on the decisions listed in §10.4.

---

## 1. Website Audit

### 1.1 Surface inventory (as built)

| Route | Surface | Notes |
|---|---|---|
| `/` | Hero → Statement → DivisionsIndex → CapabilityGrid → Principles → VisionQuote → GroupCta | 7 sections |
| `/about` | PageHero → Mission/Vision → Philosophy → Founder → CtaCard | carries Organization+WebSite schema |
| `/companies` | PageHero → 4 division panels → compounding loop → Horizon → CtaCard | strongest brand argument on the site |
| `/technology` | PageHero → CapabilityGrid → Engagement → Posture → DivisionLinks → Cta | capability home |
| `/education` | PageHero → 6 pillars → Journey → Audience → DivisionLinks → Cta | talent surface |
| `/labs` | PageHero → inquiries → DivisionLinks → Cta | research surface |
| `/ventures` | PageHero → Thesis → Formation → Criteria → Horizon → Cta | investor-facing |
| `/contact` | PageHero → contact form (5 reason codes) → details | only conversion endpoint |
| `/verify` | credential lookup | genuine differentiator, under-surfaced |
| `/login`, `/legal/*` | utility | correct, quiet |

**Infrastructure that is already right** (do not touch): token system (`tokens.css`), fluid type scale,
canonical + OG + Twitter metadata on every route (`page-metadata.ts`), sitemap with priorities, JSON-LD
`Organization`/`WebSite`/`BreadcrumbList`, 20+ intentional 301s for retired agency routes, reduced-motion
parity in every animated component, 51 unit tests, all four checks green.

### 1.2 Scorecard

| Dimension | Grade | Evidence |
|---|---|---|
| Visual craft | **8.5/10** | coherent hairline-editorial system, disciplined tokens, consistent `PageHero`/`Section` primitives |
| Copy quality | **7.5/10** | voice is disciplined and ban-compliant; hero subhead is a list, not a promise; "real-world problems" is filler |
| Information architecture | **6/10** | the four divisions are stated **four times above the fold-3** (GroupPlate, division strip, DivisionsIndex, mega menu) and then never deepened — six capabilities have **no URLs at all** |
| Trust / proof | **2/10** | zero stats, zero logos, zero case studies, zero SLAs, zero standards surfaced outside `/technology`. The one hard trust asset (`/verify`) is footer-only |
| Conversion | **5/10** | single terminal CTA; "Partner With Us" reused at header, hero, footer, and every page — no stage-aware routing |
| SEO foundation | **7/10** | mechanics excellent; ceiling low — no content hub, no per-capability landing pages, 5 of 8 schema helpers unused |

### 1.3 Findings (evidence-based)

- **F1 — Repetition without depth.** Homepage states "four divisions" in the hero plate, the hero strip,
  and `DivisionsIndex`; the mega menu repeats them a fourth time. After fold 2 the visitor still knows
  *what* the group is and nothing about *how good* it is.
- **F2 — No proof anywhere.** `testimonials`, `trust-bar`, `pricing` were deleted in the agency-era purge
  and nothing replaced them. A 2024-founded group asking enterprise buyers to "Partner With Us" with zero
  evidence is the single largest conversion gap.
- **F3 — Capabilities are link-less.** `CAPABILITIES` in `capability-grid.tsx` has no `href`s. Six buyer
  search intents ("AI systems company", "workflow automation India") resolve to one URL or none.
- **F4 — Nav/IA drift.** Inline nav shows `Technology / Education / Labs / Ventures` while the "Companies"
  mega shows the same four plus two links — pure duplication. Proposed labels `Solutions` (301s to
  `/technology`) and `Insights` (no route) cannot ship as-is.
- **F5 — Schema debt.** `productSchema` still targets the deleted `/platform/:slug` routes;
  `serviceSchema`, `faqSchema`, `blogSchema`, `jobSchema` are implemented, tested, and unused in production.
- **F6 — Theme-parity defect.** Ten hardcoded `via-white/[0.12–0.14]` inset highlight hairlines
  (`about`, `companies`, `ventures`, `group-cta`, `vision-quote`, `contact-form`, `hero`) vanish in
  `[data-theme="light"]` — the "luxury tell" silently disappears for light-mode users.
- **F7 — Footer over-promise.** "Investor Relations" links to the generic `/contact` form — a label that
  promises a channel the site does not have.
- **F8 — Blog retired but not replaced.** `/blog` 301s to `/labs`; there is no publishing surface, so
  every future content/SEO play has nowhere to land.

---

## 2. Brand Problems

- **B1 — The tagline eats the headline.** "Building What Comes Next." is both `site.tagline` and the H1.
  Above the fold the brand says one idea twice and never says what it *does*.
- **B2 — The subhead is a capability list.** "creates intelligent technology, develops practical talent,
  and builds scalable ventures that solve real-world problems" — three parallel verbs, no hierarchy, and
  "solve real-world problems" is the exact phrase every company on earth claims. It is the weakest
  sentence on the site.
- **B3 — Scale ambition has no scaffolding.** The positioning is billion-dollar/enterprise, but nothing
  on-page is structural about scale: no standards language on the home page, no operating model, no
  evidence. The claim must be **methodological** (how we work) because it cannot yet be **empirical**
  (what we have shipped at scale).
- **B4 — Naming drift.** Nav says *Technology*, footer says *Technology Services*, metadata title says
  *Technology Services*, page eyebrow says *Shribhuti Technologies*. Three names for one division erode
  the "one standard" argument the copy keeps making.
- **B5 — The best brand argument is buried.** The compounding loop ("A loop, not a lineup") on
  `/companies` — the structural reason the group exists — sits below the fold of an inner page. It should
  be a home-page pillar.
- **B6 — India→global is stated once.** "A business group from India, built to global standard" appears
  only in `/about`. The global-standard motif needs a repeatable device (standards bar, delivery posture,
  verification), not a one-off line.
- **B7 — Trust rests on one voice.** The founder quote is the site's only human element. Institutions
  outlive founders — the copy says so — but the design leans entirely on a founder's words.

---

## 3. Design Problems

- **D1 — Rhythm monotony.** `Statement → DivisionsIndex → CapabilityGrid → Principles` are four
  consecutive sections with the same grammar: hairline top border + mono index + 3/4-column grid. No
  change of scale, no full-bleed moment, no visual peak. A $250k site has at least one moment where the
  design changes temperature.
- **D2 — The hero's right column carries no information.** `GroupPlate` re-lists the four divisions
  (F1) — the most expensive real estate on the site is spent on a repetition.
- **D3 — No "evidence register."** The visual language has cards, hairlines, and quotes, but no component
  for proof: no stat band, no logo wall, no standards bar, no case-study frame.
- **D4 — Mobile hero is text-only.** `GroupPlate` is `hidden lg:block`; on phones the hero is headline +
  paragraph + buttons with no visual artifact.
- **D5 — Index-number fatigue.** Mono `01–06` indices appear in six sections; the device has become
  wallpaper instead of rhythm.
- **D6 — CTA density.** One terminal `GroupCta`; no mid-page conversion moment on a ~7-section page.
- **D7 — Light-mode highlight loss** (F6 above): the signature inset hairline is hardcoded white.

---

## 4. UX Problems

- **U1 — No in-page wayfinding.** Long pages (`/technology`, `/education`) have no section index or
  progress cue; breadcrumb only covers hierarchy, not depth.
- **U2 — One door for four buyers.** Enterprise buyer, institution, founder/investor, and prospective
  participant all end at the same generic form. Reason codes exist in the form, but the *path* to it is
  identical for everyone.
- **U3 — Hero strip vs. short viewports.** The absolutely-positioned division strip overlays
  `min-h-[calc(100dvh-var(--header-h))]`; on short landscape phones it can crowd the CTA row.
- **U4 — Trust deficit at the point of commitment.** The contact form itself is strong — it already
  promises "a response within one business day" and a "What Happens Next" block. The gap is that this
  promise appears *nowhere else*: not in the meta description, not in the hero CTA area, not in the
  trust band — so reassurance dies on the exact pages where doubt forms.
- **U5 — Misleading footer label** — "Investor Relations" → generic contact (F7).
- **U6 — `/verify` is undiscoverable.** The site's only *interactive proof* lives in the footer's Engage
  column; education's pillar links it, nothing else does.
- **U7 — No search** — acceptable today; becomes a real gap once Insights exists.

---

## 5. Complete Redesign Plan

### 5.1 New navbar — label → route mapping

| Proposed label | Target | Status | Action |
|---|---|---|---|
| **The Group** | `/about` + mega (Who We Are · Our Companies · Contact) | exists | rename the "Companies" mega to "The Group"; it absorbs the group-level links |
| **Capabilities** | `/technology` | exists | relabel inline `Technology` → `Capabilities` |
| **Solutions** | `/solutions` | **301 → `/technology`** | **deferred by decision** (§10.4 #5) — the label ships only with a real outcomes index, never as a redirect |
| **Talent Programs** | `/education` | exists | relabel inline `Education` → `Talent Programs` |
| **Labs** | `/labs` | exists | keep |
| **Insights** | `/insights` | ✅ built (P1) | hub + 3 essays live; label shipped in nav |
| **Partner With Us** | `/contact` | exists | stays a CTA button, never a nav item |

**Config A — shippable now (no new pages):**

```
[The Group ▾]  Capabilities  Talent Programs  Labs  Ventures      [Partner With Us]
```

The mega under "The Group" restructures to two columns — *Divisions* (4) and *Company* (Who We Are ·
Our Companies) — and the four inline links are **relabeled** (`Technology → Capabilities`,
`Education → Talent Programs`): the bar speaks in category language while the mega carries the
directory, removing the F1 criticism that both surfaces said the identical thing in identical words.

**Config B — target state (after `/solutions` + `/insights` ship):**

```
[The Group ▾]  Capabilities  Solutions  Talent Programs  Labs  Insights   [Partner With Us]
```

Single source of truth remains `src/config/navigation.ts`; header, mobile drawer, and footer all read
from it — no per-surface drift.

### 5.2 Sitemap & route plan

- Keep all 12 published routes; `/insights` + `/insights/[slug]` **shipped (P1)**; `/solutions`
  **deferred by decision** (§10.4 #5).
- Do **not** remove the `/solutions` → `/technology` redirect until a real page exists; `/insights`
  has shipped, and `/blog` → `/labs` stays in place (old agency URLs must never resurrect).
- Capability anchors (`/technology#ai-systems`, `#workflow-automation`, …) are canonical first-level
  targets; dedicated capability pages **deferred by decision** (§10.4 #7, gated on search-volume
  evidence).

### 5.3 SEO architecture

**Per-route titles/metas (target state):**

| Route | Title pattern | Description spine |
|---|---|---|
| `/` | `SHRIBHUTI GROUP — Building What Comes Next` | group thesis + four divisions |
| `/about` | `Who We Are — SHRIBHUTI GROUP` | mission/vision/founder |
| `/companies` | `Our Companies — Four Divisions, One Standard` | the compounding loop |
| `/technology` | `Capabilities — AI, Automation & Enterprise Software` | six capabilities + outcomes |
| `/education` | `Talent Programs — Project-Based Engineering Education` | journey + verifiable credentials |
| `/labs` | `Labs — Research Before Capital` | inquiries |
| `/ventures` | `Ventures — Founding From Proven Capability` | formation + criteria |
| `/contact` | `Partner With Us — SHRIBHUTI GROUP` | response SLA in description |
| `/insights` | `Insights — SHRIBHUTI GROUP` | essays + hub; BlogPosting schema live |

**Schema plan:**
- Keep: `Organization`, `WebSite`, `BreadcrumbList` (all emitted).
- ~~**Fix:** `productSchema` emits URLs under deleted `/platform/*`~~ — **done (P0):** removed from
  the helper surface along with its test (F5).
- ~~**Activate:** `serviceSchema` (one per capability), `faqSchema` (contact + education)~~ —
  **done (P2):** six anchored Service nodes on `/technology`; FAQPage on `/contact` + `/education`,
  each fed by the same array as the visible copy (`src/data/faq.ts`). `blogSchema` — **live (P1)**
  on `/insights` and each essay.
- **Defer:** `jobSchema` until careers exist as a real route (they 301 to `/education` today).

**Internal-linking graph:**

```
home ──► divisions (technology / education / labs / ventures)
  │           │
  ├──► companies ◄── about          each division ──► capability anchors ──► /contact
  │                                        │
  └──► insights (P1) ──► divisions + about   education ──► /verify   contact ──► SLA block
```

Rules: every page links ≥1 sibling and `/contact`; capability anchors are the primary long-tail entry;
`/verify` gains at least two in-content entrances (home trust band, education pillar).

### 5.4 Trust-building system (the core fix for F2)

Seven components, ordered by how fast they can be honestly populated — **no invented logos, no fake
numbers, ever**:

1. **StatRow** — structural facts only: `2024 Founded · 04 Divisions · 01 Engineering Standard ·
   Verifiable Credentials`. Honest because each is checkable on-site.
2. **StandardsBar** — lifts the four `POSTURE` claims from `/technology` (observability, least-privilege
   security, cost transparency, built-to-hand-over) onto the home page as the empirical backbone of
   "global standard."
3. **ProcessTransparency** — the three engagement phases (`Understand → Build → Operate`) already written
   for `/technology`; promoted to home so buyers see *how* before they are asked to talk.
4. **VerificationSurface** — `/verify` gets an entrance from the home trust band and the contact page:
   "Every credential we issue can be checked — try it."
5. **ResponseSLA** — the promise already lives on `/contact` ("within one business day", plus a
   "What Happens Next" block). P0 extends it into the contact meta description so the reassurance is
   visible before the click, and the trust band carries the checkable half of the proof.
6. **EvidenceCards** (P2 ✅) — case-study frames: context → system → measured outcome. Frame shipped
   data-gated; only fills when real numbers exist.
7. **HumanAnchor** — founder quote stays, but gains institutional reinforcement (named accountability,
   not personality marketing).

### 5.5 Conversion architecture

Stage-aware CTA matrix — each stage gets its own verb and destination:

| Stage | Visitor intent | CTA | Destination |
|---|---|---|---|
| Learn | "What is this group?" | Explore Our Companies | `/companies` |
| Evaluate | "How do they work?" | See How We Work | `/technology#engagement` |
| Engage | "Talk to them" | Partner With Us / Discuss a Deployment | `/contact` |
| Talent | programs | Request the Curriculum | `/contact?reason=education` |
| Verify | check a credential | Verify a Credential | `/verify` |

Add one **mid-page CTA band** after Capabilities on the home page (currently zero conversion moments
between fold 1 and the last section).

### 5.6 Content architecture (P1)

- `/insights` hub + 3 seed articles (group thesis, engineering standards, credential verification) —
  unlocks `blogSchema`, gives Ads/social a landing surface, and retires the F8 gap.
- `/solutions` only if written as *outcomes/industries* (not a copy of `/technology`); otherwise keep
  Config A and spend the effort on Insights instead.

---

## 6. FAANG-Level Homepage — section-by-section spec

Narrative arc: **statement → proof → shape → capability → standard → voice → ask.**

| # | Section | Purpose | Content spec | CTA | Motion |
|---|---|---|---|---|---|
| 1 | **Hero** | one idea + one action | H1 (chosen variant), one-sentence promise, 2 CTAs; right plate **re-purposed from division list → proof plate** (see §7.2) | primary: Explore the Group · secondary: Partner With Us | existing mask reveals, ≤1.4s, then silent |
| 2 | **Trust Band** *(new)* | answer "why believe you" above the fold-2 | 4-item `StatRow` + verification link | Verify a Credential → `/verify` | single fade, no counters-spinning gimmicks |
| 3 | **Statement** | spine | `Technology. Talent. Transformation.` (keep) | — | existing |
| 4 | **Divisions Index** | the shape of the group | 4 divisions, one line each (keep; trim hero plate duplication) | each → division | existing |
| 5 | **Capabilities** | what the group builds | 6 capabilities **now with anchors** | Discuss a Deployment (mid-page band here) | existing |
| 6 | **Standard** *(new on home)* | how the group works | `Understand → Build → Operate` + 4 posture lines (lifted from `/technology`) | See How We Work | existing rise reveals |
| 7 | **Principles** | institutional character | 3 tenets (keep) | — | existing |
| 8 | **Insights** *(P1)* | currency + SEO | latest 3 posts | Read Insights | existing |
| 9 | **Vision Quote** | horizon | founder line + industrial-platform horizon (keep) | — | existing |
| 10 | **Group CTA** | the ask | stage-aware: primary Partner With Us · secondary See How We Work | `/contact`, `/technology#engagement` | existing |

Fold logic: fold 1 = promise + proof (1–2), fold 2 = shape (3–4), fold 3 = substance (5–6),
fold 4 = character (7–9), close = ask (10).

---

## 7. New Copywriting

### 7.1 Messaging architecture

**Core assertion:** *Capability compounds.* — the group is built so every system, every engineer, and
every venture makes the next one stronger.

| Audience | Message | Proof |
|---|---|---|
| Enterprise buyer | Systems built to be operated, not demoed | standards bar + engagement phases + capability outcomes |
| Institution / talent | Learning ends in shipped, verifiable work | `/verify` + journey + credentials |
| Founder / investor | Ventures start from capability the group already proved | compounding loop + formation criteria |
| Global observer | Built in India, held to global standard | one engineering standard across four divisions |

### 7.2 Ten hero sets (headline · subheadline · CTA pair)

1. **Building What Comes Next.** · *Shribhuti Group creates intelligent technology, develops practical
   talent, and builds scalable ventures — four divisions, one engineering standard.*
   → Explore Our Companies · Partner With Us
2. **Capability that compounds.** · *A business group built so every system, every engineer, and every
   venture makes the next one stronger.*
   → See How the Group Works · Start a Conversation
3. **The systems enterprises run on — and the engineers who run them.** · *Technologies builds
   production AI and software. Education develops the people who operate them. One group, one standard.*
   → Discuss a Deployment · Talent Programs
4. **Built in India. Held to global standard.** · *Four divisions operating with the discipline of an
   institution and the pace of a product company.*
   → Who We Are · Partner With Us
5. **One group. Four divisions. One standard.** · *Technology enterprises depend on, talent the industry
   is ready for, research before capital, and ventures that compound.*
   → Our Companies · Talk to the Group
6. **We build what outlasts the engagement.** · *Platforms, products, and standards over deliverables —
   plus the engineers trained to run them after we leave.*
   → See How We Work · Discuss a Deployment
7. **Intelligence, engineered into operations.** · *AI systems, automation, and enterprise software
   deployed inside real businesses — with audit trails, cost lines, and human oversight built in.*
   → Explore Capabilities · Request an Introduction
8. **From proven systems to the next company.** · *The group forms ventures from capability it has
   already proved — supplying systems, talent, and capital, then stepping back.*
   → See Our Companies · Partner With Us
9. **The infrastructure of what comes next.** · *The technology, the talent, and the companies that
   follow — built quietly, and for the long horizon.*
   → Explore the Group · Start a Conversation
10. **Four disciplines. One compounding system.** · *Technologies builds. Education develops. Labs
    explores. Ventures scales — and each returns its strength to the others.*
    → See the Ecosystem · Partner With Us

**Recommendation:** ship **#1** as the H1 (it *is* the tagline — B1 is solved by letting the subhead do
new work: the current subhead is replaced by the proof-carrying version above) or **#6** if a
capability-first stance is preferred. Sets #3/#7 are strongest for paid-landing reuse.

**Ten CTA label variations:** Explore Our Companies · Partner With Us · Discuss a Deployment · Start a
Conversation · Talk to the Group · See How We Work · Bring Us the Problem · Request an Introduction ·
Request the Curriculum · Build With Shribhuti.

### 7.3 Trust-system copy

- **StatRow:** `2024 — Founded` · `04 — Divisions` · `01 — Engineering standard` · `100% — Credentials
  verifiable`
- **SLA line (contact metadata — the visible promise already exists on the page):** *"Every inquiry
  receives a response within one business day — from a person who can act on it."*
- **Standards line:** *"Observability, least-privilege security, and cost attribution ship in every
  system — not as an enterprise tier."*
- **Verification line:** *"Every credential we issue can be checked at shribhuti.com/verify."*

### 7.4 Global-scale vision copy

- Anchor (exists, keep): *"A business group from India, built to global standard."*
- Support: *"Standards are not location-dependent. The group holds one engineering bar across four
  divisions — the same one it intends to hold across every market it enters."*
- Horizon: *"The ventures of tomorrow will inherit the systems and talent of today. That is how a
  business group compounds — and how institutions outlast their founders."*

### 7.5 Voice guardrails (unchanged)

No "passionate / cutting-edge / revolutionize / synergy / world-class / disrupt"; no exclamation marks;
no emoji; claims structural or methodological only; founder named once, on `/about`.

---

## 8. Component Architecture

New components follow existing conventions (`src/components/sections/*` for composed sections,
`src/components/ui/*` for primitives, typed data in `src/data/*`):

| Component | Kind | Responsibility |
|---|---|---|
| `TrustBand` | server section | StatRow + verification link; props: `stats: {label, value}[]` |
| `StatRow` | ui primitive | 2–4 column hairline stat band; accessible `<dl>` semantics |
| `StandardsBar` | server section | renders shared `POSTURE` data (imported from one source) |
| `EngagementStrip` | server section | `Understand → Build → Operate` — single source imported by home + `/technology` |
| `MidPageCta` | server section | stage-aware band (`primary`/`secondary` labels + hrefs as props) |
| `CapabilityList` | server section | capability grid **with `href`/`anchor` support** (fixes F3) |
| `EvidenceCard` | server section | case-study frame: context → system → outcome (data-gated; empty until P2) |
| `SectionIndex` | client ui | sticky in-page section nav for long pages (U1) |
| `LogoWall` | server section | **reserved** — renders only from `src/data/proof.ts`; refuses empty input |

Data single-sourcing: `src/data/capabilities.ts` (shared by home, `/technology`, future `/solutions`),
`src/data/trust.ts` (stats, SLA, standards), `src/data/insights.ts` (P1). One typed export per domain —
the same pattern `navigation.ts` already uses for the header/footer.

Accessibility requirements: every new section gets `aria-labelledby`, stats as `<dl>`, lists as `<ul>`
with `list-none p-0` (existing house style), all motion behind `Reveal` with reduced-motion parity.

---

## 9. Animation Architecture

**Principles (already enforced — formalize, don't reinvent):**

1. **Front-loaded, then silent.** Everything settles within ~1.4s of load (hero mask reveals,
   staggered lines); nothing loops, ever. No animated counters, no particles, no ambient drift.
2. **Reveals on enter.** Below-fold sections use `Reveal` (IntersectionObserver) with the existing
   stagger cadence: 60–90ms per item, max 4 items staggered.
3. **Bands:** micro-interactions 150–200ms · reveals 500–950ms · hero lines up to 950ms. Easing is the
   house curve `[0.2, 0, 0, 1]` (`EASE` in `hero.tsx`).
4. **Scroll-linkage only in the hero** — content `y: 0→36`, plate `y: 0→64`, background opacity fade;
   no scroll-jacking anywhere else.
5. **Reduced motion is parity, not absence** — `useReducedMotion()` collapses masks, parallax, and
   staggers to static; hover transitions keep color changes but drop transforms
   (`motion-reduce:` variants already in buttons/cards).
6. **Keyframes live in `motion.css`** under the `shribhuti-*` namespace; new components consume tokens,
   never inline ad-hoc `@keyframes`.
7. **Budget:** zero CLS from animation, `will-change` only on hero parallax layers, no `transform` on
   layout properties, JS-light critical path (server-rendered above fold).

New components inherit: `TrustBand` = single 600ms fade (no count-up), `MidPageCta` = rise reveal,
`SectionIndex` = color-only active state (no sliding pill animation under reduced motion).

---

## 10. Implementation Roadmap

> **Status — P0 ✅ · P1 ✅ · P2 ✅ · P3 ✅ — all executed and verified**
> (`typecheck` · `lint --max-warnings=0` · `test` 78/78 · `build` all pages, green; changes left
> uncommitted). Two items deferred **by decision** with their gates recorded: `/solutions` (§10.4 #5)
> and dedicated capability pages (P2.14).
>
> **Post-roadmap (measurement pipe):** the §3 precondition in `GROWTH_PLAYBOOK_2026.md` is now
> shipped — `analytics_events` (Prisma) + `POST /api/analytics` + `/admin/analytics` read surface,
> and `/api/vitals` persists through the same store. This work also repaired a pre-existing root
> cause: the proxy's double-submit CSRF required an `x-csrf-token` header no client ever sent, so
> **every browser-side POST (contact form, vitals) was 403-ing**. Fix: cookie is now JS-readable
> (the pattern's own design), `src/lib/security/csrf-client.ts` echoes it, all five client POSTs
> attach it. Verified at runtime: POSTs without the header still 403, with it → 204/200.

### P0 — this week (copy + structure, no new pages)
1. Navbar Config A: rename mega → "The Group", drop the four duplicated inline links, relabel
   `Technology → Capabilities`, `Education → Talent Programs` (`navigation.ts` + header/drawer/footer).
2. Ship chosen hero set (§7.2) + new subhead; re-purpose `GroupPlate` from division list → proof plate
   (fixes F1/D2).
3. Add `TrustBand` + `StandardsBar` to the homepage (§5.4 items 1–2).
4. Contact SLA line (§7.3) on `/contact`; footer "Investor Relations" → honest label (F7).
5. Fix ten hardcoded white hairlines → token-based highlight (F6, light-theme parity).
6. Schema cleanup: repoint/remove `productSchema`'s dead `/platform` URLs (F5).
7. Capability anchors on `/technology` + hrefs in `CapabilityGrid` (F3).

### P1 — next sprint (new surfaces)
8. ✅ `/insights` hub + 3 seed articles + `blogSchema`; added to sitemap (F8).
9. ✅ Mid-page CTA band + stage-aware CTA copy on home + all four division pages (§5.5).
10. ✅ `SectionIndex` on `/technology`, `/education` (U1).
11. `/solutions` — **deferred by decision** (§10.4): Config A ships, Config B (which needs `/solutions`
    + `/insights`) stays gated until long-tail volume justifies an outcomes index. `/solutions` →
    `/technology` 301 stays in place.

### P2 — proof layer
12. ✅ `EvidenceCard` + `LogoWall` shipped **data-gated**: both render only from
    `src/data/proof.ts` and return `null` while it is empty — the frame exists, and no number or
    mark appears until it is real and permissioned. Wired into the homepage (evidence band +
    trusted-by band), covered by `proof.test.tsx`.
13. ✅ `faqSchema` live on `/contact` and `/education` — each fed by the same array as the visible
    `FAQBlock` copy (`src/data/faq.ts`); `serviceSchema` live on `/technology` — six Service nodes,
    one per capability, anchored to `#slug` via the new `path` override.
14. **Dedicated capability pages — deferred by decision** (§10.4): the six capabilities already have
    permanent, linkable anchors (`/technology#slug`) and `Service` schema; long-tail standalone pages
    are justified only by search-volume evidence, same gate as `/solutions`.

### P3 — growth
15. ✅ `docs/GROWTH_PLAYBOOK_2026.md` — content cadence for `/insights` (schedule, rotation, review
    gates), paid-landing reuse of hero sets #3/#7 (route recipe, stage discipline, indexability
    rules), and the experimentation framework (variant classes, never-vary list, ship/kill loop,
    instrumentation preconditions).

### 10.4 Decisions (resolved)
1. **Hero set:** **#1** — tagline H1 + proof subhead ("…four divisions, one engineering standard").
2. **Nav:** **Config A** shipped now; Config B gated on `/insights` + `/solutions`.
3. **`/insights`:** built in P1 — hub + 3 seed essays + schema + sitemap + nav entries.
4. **GroupPlate:** **proof plate** — division list replaced by checkable stats (04 divisions · 01
   engineering standard · 100% credentials verifiable).
5. **`/solutions`:** **deferred** — keep the `/solutions` → `/technology` 301; revisit only if
   long-tail search volume justifies an outcomes index (gate for Config B).
6. **Proof data:** case studies and logos live **empty** in `src/data/proof.ts`; `EvidenceSection`
   and `LogoWall` return `null` until real, permissioned numbers exist (P2.12).
7. **Capability pages:** **deferred** — `#slug` anchors + `Service` schema cover the address; standalone
   pages ship only on search-volume evidence (P2.14).

### 10.5 Verification (every phase)
`npm run typecheck && npm run lint && npm test && npm run build` — all four green before any phase is
considered done; reduced-motion and keyboard paths re-checked on touched components.
