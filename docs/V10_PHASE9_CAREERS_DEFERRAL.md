# V10 Phase 9 — Careers (gated deferral, verified)

**Status:** Complete — verification only, **no code changes**
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` §3.1 (F-A/G2), §6.1–§6.2 decisions
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests **135/135** ✅ · build EXIT=0 ✅

---

## 1. Scope

G2 assigned `Careers` to Phases 3 and 9, resolved at §6.1: the label ships **only** with
real careers routes — a nav label pointing at a 301 violates the invariant documented at
the top of `navigation.ts`. The careers phase is therefore gated, not open. Phase 9's job
is to verify the gate still holds after Phases 3–8 and record the release condition.

## 2. Gate verification (evidence at Phase 9 close)

| Check | Expected | Found |
|---|---|---|
| `/careers` route | does not exist | `src/app/**/careers/**` — zero matches |
| `/careers` redirect | permanent 301 to a live route | `next.config.ts:151` → `/education`, `permanent: true` |
| `Careers` nav label | absent from all three nav surfaces | `navigation.ts` — no `Careers` entry in `megaNav`, `navRoutes`, `navCtas`, or `footerNav` (asserted by `navigation.test.ts`) |
| `jobSchema` | implemented, tested, **unwired** | `src/lib/json-ld.ts:169` (`jobSchema`) + `:127` (JobPosting detail); tested at `json-ld.test.ts:69`; imported by **no page** |
| Redirect invariant | no nav entry points at a retired route | `navigation.test.ts` walks every nav href against built routes |

Nothing changed in any phase since the audit that weakens the gate: no careers route was
added, no label slipped into a menu, and the schema helpers remain reachable only from
tests.

## 3. Release condition (when careers becomes real)

1. Ship actual routes (`/careers` listing + `/careers/[slug]` detail) with real openings
   only — no "coming soon" postings, per the no-invented-proof rule.
2. Un-retire `/careers` in `next.config.ts` (remove the 301) and add the routes to the
   sitemap.
3. Wire `jobSchema` on the listing page and `jobPosting` on detail pages — both helpers
   are tested and ready.
4. Add the `Careers` nav label last, after 1–3 pass the four gates; `navigation.test.ts`
   enforces the route existence automatically.

## 4. Gates

Run after Phase 8 close with no Phase 9 source changes: typecheck ✅ · lint ✅ ·
tests **135/135** ✅ · build exit 0 ✅. The `/careers` redirect is re-checked at runtime
in the Phase 13 QA sweep.

All repository changes remain **uncommitted** per instruction.
