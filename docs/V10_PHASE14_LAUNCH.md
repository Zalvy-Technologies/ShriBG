# V10 Phase 14 — Launch, Documentation Consolidation, Final Roadmap

**Status:** Complete
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` (all phases 1–13 closed) ·
`docs/V10_PHASE13_QA_SWEEP.md`
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests **192/192**
(23 files) ✅ · build EXIT=0 ✅

---

## 1. Scope

Phases 2–13 built and hardened the site; Phase 13 proved it. Phase 14 is the
last phase of the V10 programme and does three things:

1. **A launch checklist** — the operational path from "green in CI" to
   "announced and reachable", written against what this repository actually does.
2. **Documentation consolidation** — one index, one canon, every historical
   document banner-marked, and the legacy brand residue removed from the files
   that ship.
3. **The final roadmap report** — what the programme delivered, what it
   deliberately did not, and what comes next with the trigger for each item.

No new product surface. No new route. No content change.

---

## 2. Deliverables

| Artefact | Purpose |
|---|---|
| [`docs/LAUNCH_CHECKLIST.md`](LAUNCH_CHECKLIST.md) | The launch path: blockers, environment contract, database, security, SEO, legal, smoke test, rollback, and an honest open-items list |
| [`INDEX.md`](INDEX.md) | The single documentation entry point — canon, programme record, historical families, policy |
| [`docs/V10_ROADMAP.md`](V10_ROADMAP.md) | The closing report of the V10 programme and a trigger-based post-launch roadmap |
| [`docs/LEGACY_DOCUMENTATION.md`](LEGACY_DOCUMENTATION.md) | Rewritten as the complete archive map — all four historical families, with counts and banner wording |
| `src/__tests__/unit/launch-readiness.test.ts` | The invariants above, enforced by the suite (11 tests) |

---

## 3. Findings and fixes

### F-1 — legacy brand residue in files that ship (operational)

The pre-rebrand brand was gone from `src/`, but it was still present in the
files an operator actually touches:

| File | Residue |
|---|---|
| `docker-compose.yml` | database, user, and default password named `zalvy` |
| `.env.example` | `zalvy_dev_password`, and a `zalvy` database in `DATABASE_URL` |
| `prisma/schema.prisma` | header comment: *"Zalvy Platform - Enterprise Production Prisma Schema"* |
| `db/migrations/0001_initial_schema.sql` | header comment: *"Zalvy Platform - Enterprise Production Database Migration"* |
| `CONTRIBUTING.md` | title: *"Contributing to ZALVY"* — with no link to any current document |

**Fix:** the database, user, and default password are now named for the group
(`shribhuti` / `shribhuti_dev_password`); the schema and migration headers are
corrected; `CONTRIBUTING.md` is rewritten as a SHRIBHUTI GROUP document that
names the four gates, the architecture rules, the proof rule, and points at the
canon.

> The local `.env` is git-ignored and was deliberately **not** changed — it is a
> developer's local file, not a shipped artefact, and changing it would break a
> local database that was provisioned under the old name.

### F-2 — `.env.example` documented a fraction of the real contract

The template carried eight variables. The code reads nineteen. A deployment
built from the template would have started with **no `SITE_URL`**, **no
`RESEND_API_KEY`**, and **no rate-limit or cache configuration** — and the
contact form would have accepted leads and notified nobody.

**Fix:** `.env.example` now carries the full contract, grouped as
*required* / *AI provider* / *optional production hardening*, each with a
comment stating what breaks when it is missing. The same table appears in
`docs/LAUNCH_CHECKLIST.md` §3, and the suite asserts the two agree.

### F-3 — 60 historical documents were not banner-marked

Phase 11 banner-marked the 24 `ZALVY_*` files. The other historical families
were described in the archive map but carried no banner — so a reader opening
`PHASE_10_PERFORMANCE.md` saw `Status: COMPLETE` and no indication that the
whole series predates the V10 programme and its phase numbering.

**Fix:** every remaining historical document now opens with a banner naming its
era and the file that supersedes it:

| Family | Count | Banner |
|---|---|---|
| `ZALVY_*.md` | 24 | *Legacy document (ZALVY era, pre-rebrand)* (Phase 11) |
| `PHASE_*.md` (old numbering) | 22 | *Historical document (pre-V10 phase series)* |
| Pre-V10 snapshots | 36 | *Historical document (pre-V10 snapshot, 2026-09-15)* |
| Pre-V10 plan series | 2 | *Historical document (pre-V10 plan)* |

Two of them — `api-versioning.md` and `database_er_diagram.md` — still carry the
pre-rebrand brand **in their title**. The titles are left as written (history is
not rewritten); their banner says so explicitly.

### F-4 — no single entry point to the documentation

A reader arriving at `docs/` had no way to tell which of 109 files were current.

**Fix:** `docs/INDEX.md` is now the entry point — a six-row "start here" table,
the 13 current-canon documents, the 14 programme records, the four historical
families with counts, and the policy that keeps the map true. The suite asserts
the counts in it match the filesystem, so it cannot drift.

### F-5 — the stack document contradicted the deployment procedure

`docs/SHRIBHUTI_TECH_STACK.md` §7 told a reader to copy `.next/static` into the
standalone output. That is what Phase 13 proved insufficient — `public/` must
be copied too, or every asset 404s.

**Fix:** the note now says both, and the reason. The same instruction is in
`README.md` and `docs/LAUNCH_CHECKLIST.md` §5.

### F-6 — one rate-limit bucket covers telemetry and the functional API

Found while re-running the Phase 13 sweeps: a back-to-back sweep run tripped the
API rate limiter and the browser sweep reported a `429` on `/legal/privacy`. The
limiter is correct — the defect is that **all** API paths share **one** bucket
per client IP, 100 requests per minute (`src/proxy.ts`). That bucket includes
`/api/analytics` and `/api/vitals`, which are sent fire-and-forget, so a `429`
loses the measurement silently.

A clean sweep against a freshly started server passes **22/22**.

**Not fixed here.** Separating telemetry from functional traffic is a behavioural
change to the limiter, which is outside a documentation phase's remit. It is
recorded in `docs/LAUNCH_CHECKLIST.md` §6 as a stated limit, with the conditions
under which it matters (shared-IP networks, launch-day bursts) and what to watch
in the first hour.

---

## 4. The launch checklist — what it says, and why it is honest

The checklist is written against the repository, not against a generic launch
guide. Each blocker names the file that creates the risk and the consequence of
ignoring it. The non-obvious ones:

- **HTTPS is a functional requirement, not a nicety.** The enforcing CSP
  contains `upgrade-insecure-requests` (`src/proxy.ts`). A browser loading the
  site over plain HTTP upgrades its own subresource requests to HTTPS and the
  page loads broken.
- **The edge must forward `X-Forwarded-For`.** Rate limiting keys on the first
  forwarded value. Without it every visitor shares one bucket and the API limit
  (100 req/min) trips for everyone at once.
- **The edge must not strip cookies.** The CSRF double-submit cookie is
  `SameSite=Strict`; a proxy that drops it turns every POST into a 403 —
  including the contact form.
- **A missing `RESEND_API_KEY` is a silently broken funnel.** The lead is
  stored; the notification is not sent. Nothing errors.
- **`public/` must be copied into the standalone output.** Next does not do it.
  This was a real Phase 13 finding.
- **The legal pages are real documents but not lawyer-reviewed.** That is stated
  as the largest standing legal risk, not buried.

It also states what was **deliberately not built** (§12) so nobody adds it at
launch time by mistake, and it ends with the five things the launch still needs
that no amount of engineering can supply: a domain, a legal review, provider
accounts, a founder sign-off, and a real lead-flow test.

---

## 5. Guard test

`src/__tests__/unit/launch-readiness.test.ts` (11 tests) locks the invariants so
they cannot rot:

1. No legacy brand string in any file that ships — `docker-compose.yml`,
   `.env.example`, `prisma/schema.prisma`, `db/migrations/*.sql`,
   `CONTRIBUTING.md`, `README.md`.
2. The database, user, and default password are named for the group.
3. `.env.example` declares every variable the code reads — the test scans
   `src/` and `next.config.ts` for `process.env.*`, so a new variable cannot be
   introduced without documenting it.
4. `docs/LAUNCH_CHECKLIST.md` states every variable the template declares.
5. The current-canon documents exist, and each is named in `docs/INDEX.md`.
6. The family counts in `docs/INDEX.md` match the filesystem, and the canon
   count matches the real canon list.
7. Every document in `docs/` that is not canon opens with a historical banner.
8. The repository-root `README.md` points at the launch checklist.
9. The standalone serve procedure (`static` **and** `public`) appears in the
   README, the tech-stack document, and the launch checklist.
10. `.env` is git-ignored.
11. The documentation set is present and non-trivial.

---

## 6. Gates

| Gate | Result |
|---|---|
| `npm run typecheck` | ✅ exit 0 |
| `npm run lint` (`--max-warnings=0`) | ✅ exit 0 |
| `npm test` | ✅ **192/192**, 23 files (+11 `launch-readiness.test.ts`) |
| `npm run build` | ✅ exit 0 |

The Phase 13 sweeps were re-run against the final build:

- **HTTP — 117/117.**
- **Browser — 22/22.** The Phase 13 record logs 21/21; that was the count of the
  script version used on the day. The current script performs 22 checks (11
  routes × console health, 6 axe routes, 1 dark-theme axe run, 2 reduced-motion,
  2 keyboard). The site result is unchanged.

A `429` appeared on the first browser run — the API rate limiter tripping from
the two sweeps running back-to-back (F-6). A clean run against a freshly started
server is green. Server stopped, port free, no temporary scripts left in the
repository.

---

## 7. Programme close

With this phase, all 14 V10 phases are complete and all 15 registered gaps are
closed — 7 implemented, 5 resolved as deliberate decisions, 3 closed as accepted
deltas. The closing summary is [`docs/V10_ROADMAP.md`](V10_ROADMAP.md).

**What remains is not engineering.** It is a domain, a contract, provider
accounts, and a founder's signature — listed in `docs/LAUNCH_CHECKLIST.md` §15.

All changes remain **uncommitted**, per instruction.
