# SHRIBHUTI GROUP — Documentation Index

**Status:** current — written Phase 14 (V10).
**Purpose:** one map of every document in this repository, with an honest answer
to the only question that matters when opening a file: *is this current guidance
or history?*

> **The rule:** canon is single. A document is either **current** (it describes
> the site as it ships) or **historical** (it describes the site as it was). Every
> historical document carries a banner saying so at its first line. Nothing is in
> between.

---

## 1. Start here

| If you want to… | Read |
|---|---|
| Understand what this site is and what it promises | [`SHRIBHUTI_BRAND_STRATEGY.md`](SHRIBHUTI_BRAND_STRATEGY.md) |
| Know the rules the content must obey | [`SHRIBHUTI_BRAND_BIBLE.md`](SHRIBHUTI_BRAND_BIBLE.md) |
| Know how the work is run | [`SHRIBHUTI_OPERATING_SYSTEM.md`](SHRIBHUTI_OPERATING_SYSTEM.md) |
| Know what the stack actually is | [`SHRIBHUTI_TECH_STACK.md`](SHRIBHUTI_TECH_STACK.md) |
| **Launch it** | **[`LAUNCH_CHECKLIST.md`](LAUNCH_CHECKLIST.md)** |
| Know what was built and what is next | [`V10_ROADMAP.md`](V10_ROADMAP.md) |

---

## 2. Current canon — 16 documents

These are authoritative. If one of them and the code disagree, the code is the
truth and the document is a bug.

### Brand and process

| Document | Purpose |
|---|---|
| [`SHRIBHUTI_BRAND_STRATEGY.md`](SHRIBHUTI_BRAND_STRATEGY.md) | Positioning, audience, the division structure, the claims the group may make |
| [`SHRIBHUTI_BRAND_BIBLE.md`](SHRIBHUTI_BRAND_BIBLE.md) | Identity system, voice rules, banned vocabulary, layout and motion rules |
| [`SHRIBHUTI_OPERATING_SYSTEM.md`](SHRIBHUTI_OPERATING_SYSTEM.md) | How phases are run, what a phase must produce, how decisions are recorded |
| [`SHRIBHUTI_TECH_STACK.md`](SHRIBHUTI_TECH_STACK.md) | The resolved stack, the four gates, the security posture, known environment notes |

### Product and launch

| Document | Purpose |
|---|---|
| [`LAUNCH_CHECKLIST.md`](LAUNCH_CHECKLIST.md) | Everything between "green in CI" and "announced" — DNS, secrets, database, smoke test, rollback |
| [`DOMAIN.md`](DOMAIN.md) | Active domain (`shribhuti.me`), Namecheap DNS records, `SITE_URL` policy, domain-switch steps, and email DNS checklist |
| [`V10_ROADMAP.md`](V10_ROADMAP.md) | The closing report of the V10 programme: what shipped, what was deliberately not built, what comes next and on what trigger |
| [`OFFERING_MODEL_OWNER_CONFIRMATION.md`](OFFERING_MODEL_OWNER_CONFIRMATION.md) | Outstanding owner confirmations for the four delivery models — which SaaS products exist today, pricing tiers, and managed-service support commitments |
| [`AI_CONSULTING_OWNER_CONFIRMATION.md`](AI_CONSULTING_OWNER_CONFIRMATION.md) | Outstanding owner confirmations for the AI Consulting entry service — pricing model, engagement length, delivery responsibility, data-handling commitments, named platforms, and contract/invoicing process |
| [`PROOF_COLLECTION_SYSTEM.md`](PROOF_COLLECTION_SYSTEM.md) | How real case studies, testimonials, and logos enter the site — and why the arrays ship empty |
| [`PROOF_GAP.md`](PROOF_GAP.md) | *(Superseded pointer)* the historical gap list; points to the system above |

### SEO

| Document | Purpose |
|---|---|
| [`SEO_BASELINE.md`](SEO_BASELINE.md) | The shipped technical SEO baseline, verified against the repository |
| [`SEO_ROUTE_MATRIX.md`](SEO_ROUTE_MATRIX.md) | Every route, its metadata, its schema, and its index policy |
| [`SEO_CONTENT_ROADMAP.md`](SEO_CONTENT_ROADMAP.md) | The content sequence that follows the launch, and why |

### Repository map

| Document | Purpose |
|---|---|
| [`INDEX.md`](INDEX.md) | This file — the map of every document |
| [`LEGACY_DOCUMENTATION.md`](LEGACY_DOCUMENTATION.md) | The map of the historical set, family by family |

---

## 3. The V10 programme record — 14 documents

The audit and the fourteen phases that closed it. Each phase document states what
it changed, what it deliberately did not, and what it proved.

| Phase | Document |
|---|---|
| 1 — Audit | [`V10_PHASE1_WEBSITE_AUDIT.md`](V10_PHASE1_WEBSITE_AUDIT.md) |
| 2 — Design system | [`V10_PHASE2_DESIGN_SYSTEM.md`](V10_PHASE2_DESIGN_SYSTEM.md) |
| 3 — Information architecture | [`V10_PHASE3_INFORMATION_ARCHITECTURE.md`](V10_PHASE3_INFORMATION_ARCHITECTURE.md) |
| 4 — Homepage | [`V10_PHASE4_HOMEPAGE.md`](V10_PHASE4_HOMEPAGE.md) |
| 5 — Trust + identity | [`V10_PHASE5_TRUST_IDENTITY.md`](V10_PHASE5_TRUST_IDENTITY.md) |
| 6 — Funnels | [`V10_PHASE6_FUNNELS.md`](V10_PHASE6_FUNNELS.md) |
| 7 — Identity audit | [`V10_PHASE7_IDENTITY_AUDIT.md`](V10_PHASE7_IDENTITY_AUDIT.md) |
| 8 — Proof readiness | [`V10_PHASE8_PROOF_READINESS.md`](V10_PHASE8_PROOF_READINESS.md) |
| 9 — Careers deferral | [`V10_PHASE9_CAREERS_DEFERRAL.md`](V10_PHASE9_CAREERS_DEFERRAL.md) |
| 10 — Technical hardening | [`V10_PHASE10_TECHNICAL.md`](V10_PHASE10_TECHNICAL.md) |
| 11 — SEO | [`V10_PHASE11_SEO.md`](V10_PHASE11_SEO.md) |
| 12 — Global | [`V10_PHASE12_GLOBAL.md`](V10_PHASE12_GLOBAL.md) |
| 13 — QA sweep | [`V10_PHASE13_QA_SWEEP.md`](V10_PHASE13_QA_SWEEP.md) |
| 14 — Launch | [`V10_PHASE14_LAUNCH.md`](V10_PHASE14_LAUNCH.md) |

The programme's own summary is [`V10_ROADMAP.md`](V10_ROADMAP.md).

---

## 4. Historical — 84 documents

All four families below carry a banner at their first line. They are kept because
deletion loses history and breaks old references — **not** because they are
guidance. Details and the full file lists are in
[`LEGACY_DOCUMENTATION.md`](LEGACY_DOCUMENTATION.md).

| Family | Count | What it is | Banner wording |
|---|---|---|---|
| `ZALVY_*.md` | 24 | The pre-rebrand platform plan — metering, billing, i18n, 3D, collaboration. Much of it never shipped | *Legacy document (ZALVY era, pre-rebrand)* |
| `PHASE_*.md` (old numbering) | 22 | The pre-V10 build-out phase series, numbered 3–31 | *Historical document (pre-V10 phase series)* |
| Pre-V10 snapshots | 36 | Product, architecture, growth, and audit documents describing the site as of 2026-09-15 | *Historical document (pre-V10 snapshot)* |
| Pre-V10 plan series | 2 | `REDESIGN_AUDIT_2026.md` and `GROWTH_PLAYBOOK_2026.md` — the SHRIBHUTI-era redesign masterplan that preceded V10 | *Historical document (pre-V10 plan)* |

One document outside `docs/` is also historical: the repository-root
[`WEBSITE_AUDIT.md`](../WEBSITE_AUDIT.md), the 2026-09-15 audit of the
pre-rebrand property.

---

## 5. Policy

1. **New documentation lands in §2** (current canon) or §3 (the programme
   record). A historical document that needs to become current is **rewritten
   under its own name**, not un-bannered — as the three `SEO_*` documents were.
2. **Nothing is deleted.** A banner is added instead. History is cheap; a
   missing reference is not.
3. **Every document states a status.** `**Status:** current — …` or
   `**Status:** Complete`. A reader should never have to guess which era a file
   belongs to.
4. **Claims trace to files.** A document that asserts a fact about the code
   names the code. A document that asserts a fact about the future says what
   triggers it.
5. **One index, one canon.** This file is the map; `LEGACY_DOCUMENTATION.md` is
   the archive map. Nothing else should be needed to find a document.

---

*Written Phase 14 (V10), the closing phase of the programme. See
[`V10_ROADMAP.md`](V10_ROADMAP.md) for the programme summary and
[`LAUNCH_CHECKLIST.md`](LAUNCH_CHECKLIST.md) for what is left to do before the
site is announced.*
