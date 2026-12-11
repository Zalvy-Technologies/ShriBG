> **Historical document (pre-V10 plan).** Superseded by the V10 programme — the gap
> register in `docs/V10_PHASE1_WEBSITE_AUDIT.md` and the `V10_PHASE*` records are current.
> Index: `docs/INDEX.md`.

# SHRIBHUTI GROUP — Growth Playbook 2026

> Companion to `REDESIGN_AUDIT_2026.md` §10 (P3 — growth). Three standing
> programs: **content cadence** for `/insights`, **paid-landing reuse** of the
> approved hero sets, and the **experimentation framework** that decides what
> stays. Voice rules from `SHRIBHUTI_BRAND_STRATEGY.md` apply to every line
> that ships under this document — no banned adjectives, no exclamation
> marks, claims structural or methodological only.

---

## 1. Content cadence — `/insights`

### The machine (already built)

Everything below runs on one typed file: `src/data/insights.ts`.

| Step | What happens | Where |
|---|---|---|
| Write | Essay added to `INSIGHTS` (slug, title, description, category, ISO date, sections) | `src/data/insights.ts` |
| Publish | Hub listing, homepage teaser, sitemap entry, and `BlogPosting` schema all regenerate from the same array | `/insights`, `/`, `/sitemap.xml` |
| Verify | `npm run typecheck && npm run lint && npm test && npm run build` — four gates, no exceptions | local / CI |

There is no CMS, no build-time fetch, and no second source of truth. An essay
that is not in `INSIGHTS` does not exist; an essay that is in `INSIGHTS`
cannot be missing from the sitemap or the schema.

### The schedule

- **Rhythm:** two essays per month for the first quarter, one per month
  after — cadence is a floor, not a quota. Nothing ships to fill a slot.
- **Rotation:** one essay per division per quarter (Technologies, Education,
  Labs, Ventures) plus at least one group-level thesis piece per quarter, so
  no single division owns the voice.
- **Depth tiers:** *thesis* (the group's position, ~800 words, 3–4 sections),
  *standard* (how something is built or operated, ~600 words), *evidence*
  (what a system changed, only when `src/data/proof.ts` rules are met — see
  §3 of the audit on proof qualification).
- **Review gate before publish:** voice check (banned list, no `!`), claim
  check (every sentence must be checkable against another page of the site or
  a real operational fact), link check (every internal link resolves — use
  the anchors that exist: `/technology#ai-systems`, `/technology#engagement`,
  `/technology#posture`, `/verify`).

### What not to publish

- Announcements with no argument ("we are excited to…") — the voice ban list
  already forbids the vocabulary; this forbids the genre.
- Numbers that fail the `src/data/proof.ts` qualification rules (written
  permission + a source that survives the client asking where it came from).
- Anything that restates a division page. Every essay must argue something
  the rest of the site *does not* already say — the site is the spec, the
  essay is the reasoning.

### Measurement

- Leading: impressions and average position per essay (Search Console, by
  `site:shribhuti.com/insights/` prefix), returning visitors to `/insights`.
- Lagging: assisted conversions — sessions containing `/insights` that reach
  `/contact` (see §3 for how this is instrumented once analytics lands).
- Quarterly: prune or update any essay that ranks for nothing after 90 days;
  a stale argument is worse than no argument.

---

## 2. Paid-landing reuse — hero sets #3 and #7

The audit's §7.2 recommends **#3** and **#7** as the paid-landing sets. They
are approved copy — reuse them verbatim; landing pages do not get to invent
new voice.

### The sets

**Set #3 — demand + talent dual-audience**

> **The systems enterprises run on — and the engineers who run them.**
> *Technologies builds production AI and software. Education develops the
> people who operate them. One group, one standard.*
> → Discuss a Deployment (`/contact`) · Talent Programs (`/education`)

**Set #7 — capability-first, single audience**

> **Intelligence, engineered into operations.**
> *AI systems, automation, and enterprise software deployed inside real
> businesses — with audit trails, cost lines, and human oversight built in.*
> → Explore Capabilities (`/technology`) · Request an Introduction (`/contact`)

### The recipe

1. **Route:** new page under `src/app/(marketing)/<campaign>/page.tsx` —
   server component, `export const metadata` via `buildPageMetadata({ … path })`
   so title, canonical, and OG all come from one call.
2. **Hero:** headline + subhead from the set above, CTA pair with the mapped
   hrefs. Composition follows `PageHero` (`src/components/layout/page-primitives.tsx`)
   — eyebrow → display headline → description → metrics row. Do not fork a
   new hero component; the metrics row is where campaign-specific proof goes,
   subject to §3's data rules.
3. **Body:** reuse existing sections rather than rewriting them —
   `CapabilityGrid`, `OperatingStandard`, `EvidenceSection` (data-gated),
   `MidPageCta`, `FAQBlock`. A landing page is a re-composition of the
   system, not a new design.
4. **Stage discipline:** the CTA verbs come from the conversion matrix
   (audit §5.5). Set #3 serves *Evaluate + Talent*; set #7 serves *Evaluate +
   Engage*. Never put two same-stage verbs on one page.
5. **Indexability:** paid pages that duplicate existing section content ship
   with `robots: { index: false }` in metadata until they carry unique copy;
   flip to indexable only when the page argues something `/technology` does
   not. Sitemap entry (`src/app/sitemap.ts`) is added **only** when the page
   is indexable — a noindexed URL in the sitemap is a contradiction.
6. **Budget guard:** the four gates before any campaign URL is handed to ads
   (`typecheck · lint · test · build`), plus a Lighthouse pass on the new
   route — paid traffic must not arrive at a slower page than organic traffic.

### Naming

Campaign slugs are lowercase-kebab, dated when ephemeral
(`insights-summit-2026-11`), evergreen when not (`enterprise-ai-systems`).
Slugs are permanent: a retired campaign 301s, never 404s mid-flight.

---

## 3. Experimentation framework

The site is server-rendered Next.js with no cookie banner dependency and no
third-party experiment SDK. That is a feature: the framework below runs on
**route-level and copy-level variants**, not on client-side bucketing
scripts.

### What can be varied (in order of preference)

1. **Route variants** — two server pages, one canonical winner: `/contact`
   vs `/contact-v2` style, each with its own metadata. Cleanest to measure
   (no client logic), cleanest to kill (delete route + 301).
2. **Section variants** — a prop on an existing section (e.g. two
   `MidPageCta` copy sets), selected server-side by a build-time flag. The
   component API already isolates copy from frame — `MidPageCta` takes title,
   description, and both CTA pairs as props precisely so copy can vary
   without touching the design.
3. **Set variants** — swap the hero set (§7.2 has ten approved sets; #1 is
   live on `/`, #3/#7 are paid-ready). A hero test is a copy test; never test
   layout and copy in the same cell.

### What may never be varied

- Voice rules, banned vocabulary, exclamation marks — these are identity, not
  hypotheses.
- The one-business-day SLA, the verification promises, or any proof claim —
  you cannot A/B a commitment.
- Reduced-motion behavior, focus states, or contrast — accessibility parity
  is a floor (audit §10.5 re-checks it every phase).
- Anything that renders different content to crawlers than to users
  (cloaking-by-variant): variants must be reachable by plain links.

### The loop

```
hypothesis → variant → primary metric → guardrails → ship / kill
```

1. **Hypothesis** — one sentence, falsifiable, tied to a stage from the
   conversion matrix (audit §5.5): *"Visitors in the Evaluate stage convert
   better when the secondary CTA points at `/technology#engagement` instead
   of `/companies`."*
2. **Primary metric** — one, chosen before launch, from the stage it serves:
   Evaluate → `/contact` starts from the page; Engage → form completions;
   Verify → `/verify` searches. Never "engagement" as a metric.
3. **Guardrails** (any breach kills the variant regardless of the primary
   metric): LCP/CLS regression via the existing Web Vitals pipeline
   (`src/components/analytics/web-vitals.tsx` → `POST /api/vitals`),
   accessibility spot-check (keyboard path + reduced-motion), and voice
   review.
4. **Duration** — a minimum of two full weekly cycles (14 days) and a
   minimum sample stated before launch; peeking daily at an underpowered
   test is how teams ship noise.
5. **Decision** — ship, kill, or iterate; recorded in
   `docs/GROWTH_PLAYBOOK_2026.md` §3.1 with date, hypothesis, result, and
   action. A killed variant gets its route 301'd and its copy removed from
   rotation so it cannot be re-tested by accident.

### Instrumentation reality check

**Shipped.** The measurement pipe the framework measures through now exists
end to end:

- `src/components/analytics/page-analytics.tsx` — cookieless pageviews and
  `data-analytics-event` named events, mounted in the marketing layout.
- `POST /api/analytics` — validated ingestion (204), per-IP rate limited.
- `POST /api/vitals` — Web Vitals persist through the same store
  (`src/lib/analytics.ts` → `analytics_events`, type `web_vital`).
- `/admin/analytics?days=7|30|90` — the read surface: top paths, named-event
  counts, CWV averages, recent ingestion.
- Privacy contract: no cookies, no IPs, no referrers; paths are stripped of
  query/hash before write (`sanitizeAnalyticsPath` is the PII boundary).
  Storage failures degrade to `[ANALYTICS_FALLBACK]` log lines — no event is
  ever silently dropped, and the client always sees 204.

What remains before the first experiment: run `npx prisma db push` against
the deployed database (the `analytics_events` table), then confirm events
appear in `/admin/analytics`. Running an experiment on unmeasured variants
is not an experiment — verify the pipe reads real numbers first.

### §3.1 Experiment log

| Date | Hypothesis | Primary metric | Result | Action |
|---|---|---|---|---|
| — | *first entry once the pipe reads real data in production* | — | — | — |

---

## Status

- **P3 items:** content cadence (§1) ✅ · paid-landing reuse (§2) ✅ ·
  experimentation framework (§3) ✅ — this document is the deliverable; the
  measurement pipe §3 describes is **shipped** (ingest + read surface +
  vitals through one store) — first step is `npx prisma db push` on the
  deployed database, then the first experiment can run.
- Audit reference: `REDESIGN_AUDIT_2026.md` §10 (P3, item 15).
