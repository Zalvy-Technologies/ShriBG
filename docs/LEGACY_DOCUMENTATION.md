# Legacy Documentation Index

**Status:** current — opened Phase 11 (V10, G11), extended Phase 14 (V10).
**Purpose:** the map of the historical set, family by family. The entry point for
everything current is [`INDEX.md`](INDEX.md).

The rule is **history is kept, canon is single**. Every document below now opens
with a banner stating that it is historical, so no reader can mistake it for
guidance.

---

## 1. `docs/ZALVY_*.md` — 24 pre-rebrand planning documents

They record the ZALVY-era product plan — metering, billing, i18n, 3D,
collaboration, monetization. Much of it never shipped; none of it is current
brand guidance.

| | | |
|---|---|---|
| ZALVY_AHA_MOMENT.md | ZALVY_BILLING_ARCHITECTURE.md | ZALVY_BUSINESS_INTELLIGENCE.md |
| ZALVY_CONTENT_CALENDAR.md | ZALVY_CONVERSION_MAP.md | ZALVY_DATA_ARCHITECTURE.md |
| ZALVY_DATA_QUALITY.md | ZALVY_DESIGN_SYSTEM.md | ZALVY_EXPERIENCE_MAP.md |
| ZALVY_FINAL_ARCHITECTURE.md | ZALVY_FINAL_RELEASE_REPORT.md | ZALVY_GLOBALIZATION_STRATEGY.md |
| ZALVY_GOLDEN_MASTER.md | ZALVY_I18N_ARCHITECTURE.md | ZALVY_LIVING_3D_INTELLIGENCE.md |
| ZALVY_LOCALIZATION_GLOSSARY.md | ZALVY_MONETIZATION_STRATEGY.md | ZALVY_POINT_OF_VIEW.md |
| ZALVY_SEARCH_INTENT_MAP.md | ZALVY_SPATIAL_BACKGROUND.md | ZALVY_SUPPORT_PHILOSOPHY.md |
| ZALVY_TIMEZONE_ARCHITECTURE.md | ZALVY_USAGE_METERING.md | ZALVY_VALUE_METRIC.md |

**Banner:** *Legacy document (ZALVY era, pre-rebrand). Retained for history only;
not current guidance.* (added Phase 11)

## 2. `docs/PHASE_*.md` (old numbering, 2026-09-15) — 22 documents

The pre-V10 build-out phase series, numbered 3 through 31: the 3D hero, the
homepage, the product ecosystem, motion, responsive work, security hardening,
performance, production readiness, architecture governance, art direction, the
API platform, monetization, customer support, globalization, and the data
platform.

They read like current status reports — several carry `Status: COMPLETE` — which
is exactly why they are banner-marked. **The V10 roadmap is the gap register in
[`V10_PHASE1_WEBSITE_AUDIT.md`](V10_PHASE1_WEBSITE_AUDIT.md) §5, executed as
[`V10_PHASE2_*`](INDEX.md) … [`V10_PHASE14_LAUNCH.md`](V10_PHASE14_LAUNCH.md).**

**Banner:** *Historical document (pre-V10 phase series, 2026-09-15). Part of the
old numbering, superseded by the V10 programme.* (added Phase 14)

## 3. Pre-V10 snapshots (2026-09-15) — 36 documents

Product, architecture, growth, and audit documents that describe the site as it
stood on 2026-09-15, before any V10 phase ran. They remain useful as a record of
intent; they are **not** a description of what ships.

**Banner:** *Historical document (pre-V10 snapshot, 2026-09-15). Describes the
product as it stood before the V10 programme; verify every claim against the code
before relying on it.* (added Phase 14)

| Area | Documents |
|---|---|
| Funnels and growth | `ACTIVATION_FUNNEL.md`, `CONVERSION_INTELLIGENCE.md`, `CONVERSION_ROADMAP.md`, `EXPERIMENTATION_BACKLOG.md`, `GROWTH_MEASUREMENT_PLAN.md`, `FOUNDER_CONTENT_ENGINE.md`, `USER_RESEARCH_PLAYBOOK.md` |
| Analytics and metrics | `ANALYTICS_EVENT_TAXONOMY.md`, `ANALYTICS_IMPLEMENTATION.md`, `METRIC_DEFINITIONS.md` |
| Architecture | `API_PLATFORM_ARCHITECTURE.md`, `INTEGRATION_ARCHITECTURE.md`, `MULTI_TENANCY_ARCHITECTURE.md`, `NOTIFICATION_ARCHITECTURE.md`, `OBSERVABILITY_ARCHITECTURE.md`, `ONBOARDING_ARCHITECTURE.md`, `WEBHOOK_ARCHITECTURE.md`, `api-versioning.md`, `database_er_diagram.md` |
| Product and lifecycle | `COLLABORATION_PRODUCT_MODEL.md`, `COLLABORATION_SECURITY_MODEL.md`, `PRODUCT_ENGAGEMENT_MODEL.md`, `RETENTION_MODEL.md`, `RETENTION_STRATEGY.md`, `RETENTION_EXPERIMENTS.md`, `REVENUE_ARCHITECTURE.md`, `LEAD_LIFECYCLE.md`, `LIFECYCLE_COMMUNICATION.md`, `SUPPORT_ARCHITECTURE.md`, `RBAC_PERMISSION_MODEL.md` |
| Experience and craft | `CONTACT_EXPERIENCE.md`, `DESIGN_DECISIONS.md`, `DEVELOPER_EXPERIENCE.md` |
| Audits | `BASELINE_AUDIT.md`, `CONTENT_SCORECARD.md`, `FINAL_STATE_AUDIT.md` |

Two of these — `api-versioning.md` and `database_er_diagram.md` — still carry the
pre-rebrand brand in their **title**. The title is left as it was written
(history is not rewritten); the banner says so explicitly.

## 4. Pre-V10 plan series — 2 documents

`REDESIGN_AUDIT_2026.md` (the SHRIBHUTI-era website audit and redesign
masterplan, with its P0–P3 execution log) and `GROWTH_PLAYBOOK_2026.md` (its
growth companion). These are the plan the V10 programme answered; the gap
register in `V10_PHASE1_WEBSITE_AUDIT.md` supersedes them.

**Banner:** *Historical document (pre-V10 plan). Superseded by the V10 programme.*
(added Phase 14)

## 5. Outside `docs/` — 1 document

`WEBSITE_AUDIT.md` at the repository root — the 2026-09-15 audit of the
pre-rebrand property. Banner-marked; the current audit of record is
[`V10_PHASE1_WEBSITE_AUDIT.md`](V10_PHASE1_WEBSITE_AUDIT.md).

## 6. Current canon (the only authoritative set)

| Purpose | Document |
|---|---|
| Index of everything | `docs/INDEX.md` |
| Strategy | `docs/SHRIBHUTI_BRAND_STRATEGY.md` |
| Identity | `docs/SHRIBHUTI_BRAND_BIBLE.md` |
| Process | `docs/SHRIBHUTI_OPERATING_SYSTEM.md` |
| Stack | `docs/SHRIBHUTI_TECH_STACK.md` |
| Launch | `docs/LAUNCH_CHECKLIST.md` |
| Roadmap + gap register | `docs/V10_PHASE1_WEBSITE_AUDIT.md`, `docs/V10_ROADMAP.md` |
| Phase records | `docs/V10_PHASE2_*` … `docs/V10_PHASE14_*` |
| SEO | `docs/SEO_BASELINE.md`, `docs/SEO_ROUTE_MATRIX.md`, `docs/SEO_CONTENT_ROADMAP.md` |
| Proof | `docs/PROOF_COLLECTION_SYSTEM.md`, `docs/PROOF_GAP.md` (superseded pointer) |

## 7. Policy going forward

- Legacy files are **not deleted** — deletion loses history and breaks old
  references.
- Legacy files are **banner-marked** so no reader mistakes them for guidance.
  Phase 14 completed this for the two families Phase 11 had not reached.
- New documentation lands under the canon table above; a legacy file that needs
  to be "current" is **rewritten under its own name** (as the three `SEO_*` files
  were).
- The invariants above are enforced by the test suite
  (`src/__tests__/unit/launch-readiness.test.ts`), so a new legacy document
  cannot ship without a banner.
