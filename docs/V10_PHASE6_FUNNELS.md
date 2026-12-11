# V10 Phase 6 — Funnels / Stage-Aware CTAs

**Status:** Complete
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` §3.7 (F-G), §5 (G12), §6.3
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests **125/125** ✅ · build EXIT=0 ✅

---

## 1. Scope

Phase 6 executed §6.3 exactly as resolved: **routing logic for the existing CTAs only**.
No newsletter, no subscription, no new funnel, no new endpoint. The commitments written in
`footer.tsx:35` ("No newsletter grab") and `contact-form.tsx` ("No lists, no newsletters")
are untouched. G12 closes as deliberate — what shipped is the plumbing the gap described:
every conversion link now carries the reader's stage to `/contact`, and the form opens with
that topic already selected.

Two decisions were put to the founder before building:

| Decision | Choice |
|---|---|
| Header CTA staging | **Intent routing only** — the label stays "Partner With Us" on every page (consistent with §6.1 keep-shipped-nav); only the destination gains `?intent=` |
| Participant topic gap (the API accepts `internship`, no UI can send it) | **Widen the "Talent & education" hint** — no new option; `internship` stays API-only |

18 files changed (15 modified, 3 new). Nothing outside this list was touched.

---

## 2. The stage map — `src/config/funnel.ts` (new)

One typed module is the single source of truth. It answers two questions: *what stage is
this route?* and *what does a `/contact` link from that stage carry?*

| Route prefix | Intent | The reader's stage |
|---|---|---|
| `/technology` | `enterprise` | evaluating a deployment |
| `/education` | `education` | participant, applicant, or institution |
| `/labs` | `partnership` | research collaboration or prototype commission |
| `/ventures` | `ventures` | venture idea, market, or investment |
| everything else (group routes, `/verify`, `/legal/*`, unknown) | `partnership` | group-level interest — the default |

Exports:

- `stageForPath(pathname)` — longest-prefix, boundary-safe match (`/technologyx` does **not**
  resolve to `enterprise`; `/insights/<slug>` resolves via its prefix).
- `withIntent(href, intent)` — appends `?intent=` **only** to `/contact` hrefs, merges with an
  existing query, never overwrites an intent already present, passes everything else through.
- `isContactHref(href)` / `DEFAULT_CONTACT_HREF` — predicates and the group-stage default.
- `FunnelIntent` — mirrors the server's allow-list (`src/app/api/v1/leads/route.ts`
  → `z.enum(["enterprise", "partnership", "education", "ventures", "media", "internship"])`);
  parity is test-enforced (§5).

The intent values are exactly the five options the contact form already offers — so every
emitted intent is preselectable, and the lead arrives at the right desk on the first hop
(the form's own stated contract, `contact-form.tsx:74-81`).

---

## 3. Routing surfaces

### 3.1 Header — label unchanged, destination staged

`header.tsx` resolves `stageForPath(pathname)` once per render and wraps both `navCtas`
render sites (desktop bar and mobile drawer) in `withIntent(cta.href, stage.intent)`.
`aria-current` still compares the raw path, so the active-route indicator is unaffected.
The nav config itself (`navigation.ts`) is untouched — `navigation.test.ts` continues to
assert that config hrefs are real routes.

### 3.2 Footer — same routing, via a client island

The first probe run failed on **two bare `/contact` links in the footer** ("Contact" and
"Partner With Us", both from `footerNav` config). The footer is a server component with no
pathname, so a small client island was added:

- **`src/components/ui/stage-link.tsx` (new)** — `"use client"`, reads `usePathname()`,
  resolves `withIntent(href, stageForPath(pathname).intent)`, renders the existing `Link`.
  Non-contact hrefs pass through untouched.
- `footer.tsx` picks `StageLink` only for contact items (`isContactHref(item.href)`); all
  other footer links stay server-rendered — one client island, not a client footer.

Result: header and footer agree on every route (verified in the probe, §6).

### 3.3 Hero and `GroupCta` defaults

Both accept `/contact` without a page-supplied stage, so both now use the group-stage
constant `DEFAULT_CONTACT_HREF` (`?intent=partnership`): `hero.tsx` (homepage secondary CTA)
and `group-cta.tsx` (its `primaryHref` default — this is what the bare `<GroupCta />` on
`/`, `/insights`, and `/insights/[slug]` renders).

### 3.4 Page CTAs — 13 placements, intent matched to the button's own copy

Every page-level contact href now carries its stage. Where a page mixes messages, the
intent follows **the button's promise**, not the route:

| Page | Placement → label | `?intent=` |
|---|---|---|
| `/` | Mid-page → "Discuss a Deployment" | `enterprise` |
| `/technology` | CapabilityGrid link "Discuss a deployment" | `enterprise` |
| `/technology` | Mid-page + final → "Discuss a Deployment" | `enterprise` |
| `/education` | Mid-page → "Request the Curriculum" | `education` |
| `/education` | Tracks link → "Request the curriculum" | `education` |
| `/education` | Final → "Start a Conversation" (apply or bring a program) | `education` |
| `/labs` | Mid-page + final → "Start a Conversation" / "Talk to the Group" | `partnership` |
| `/ventures` | Mid-page + final → "Start a Conversation" / "Talk to the Group" | `ventures` |
| `/companies` | Final → "Partner With Us" | `partnership` |
| `/about` | CtaCard secondary → "Partner With Us" | `partnership` |
| `/login` | "Talk to us" (no account yet) | `media` — the API's catch-all topic |

After this sweep, a source-wide assertion holds: **no `.tsx` file in `src/` contains a bare
`href="/contact"`** (enforced by test, §5).

---

## 4. The receiving end — `/contact`

### 4.1 Stage preselect (`contact-form.tsx`)

`useSearchParams()` reads `intent` and preselects the matching topic **once, on mount**:

```ts
const match = REASONS.find((option) => option.value === intent);
return { ...initialFormData, reason: match ? match.value : "" };
```

- **Fail-closed:** the parameter is validated against the `REASONS` allow-list. An unknown
  value (`?intent=bogus-value`) or a valid-but-unoffered intent (`?intent=internship`) leaves
  the field empty — nothing arbitrary is ever injected into the select, and the existing
  "Select a topic." validation still applies on submit.
- **Read-once:** later client-side navigation between CTAs never overwrites what the
  visitor has already typed.
- `contact/page.tsx` wraps the form in `<Suspense>` — required for the static prerender of
  `/contact` now that the form reads search params.

### 4.2 Widened topic hint (founder's choice)

`Talent & education` hint: "Programs, college partnerships, hiring graduates" →
"Programs, **applications**, college partnerships, hiring graduates" — a participant applying
to a program now has a stated home in the form. No new option; `internship` remains
reachable only through the API (documented as a deferral, §8).

---

## 5. Tests added — `src/__tests__/unit/funnel.test.ts` (30 tests)

| Group | Count | Asserts |
|---|---|---|
| Stage routing | 19 | `it.each` table over 18 routes (group fallbacks, division prefixes at depth, boundary cases `/technologyx`, `/labs-and-ventures`) + empty-path fallback |
| `withIntent` | 5 | appends, merges with existing query, never overwrites, leaves non-contact and lookalike hrefs (`/contacting`, absolute URLs) alone, default constant |
| Intent parity | 2 | every intent referenced anywhere in `src/` (page hrefs + stage map) is accepted by the leads API's `z.enum` **and** has a matching form option |
| Source wiring | 4 | zero bare `href="/contact"` in any `.tsx`; header wraps `withIntent` at exactly 2 sites (desktop + drawer); hero and `GroupCta` use `DEFAULT_CONTACT_HREF`; footer routes contact items through `StageLink` |

Suite: **95 → 125 tests, 17 → 18 files.**

---

## 6. Browser verification

Local standalone build on `:3199`, Playwright — **46/46**:

- **Header staging (18):** for each of `/`, `/technology`, `/education`, `/labs`, `/ventures`,
  `/insights`, `/about`, `/companies`, `/login` — CTA href equals the expected
  `/contact?intent=…` **and** the label is still "Partner With Us".
- **Mobile drawer (1):** `/technology` → `?intent=enterprise`.
- **In-page CTAs (4):** `/technology` ≥3 enterprise CTAs; `/ventures` ≥2 ventures CTAs;
  `/education` ≥3 education CTAs; homepage has **0 bare** `/contact` links with
  mid-page = `enterprise`, hero/group = `partnership`.
- **Preselect (8):** all five offered intents select correctly; `internship`,
  `bogus-value`, and no-param all render empty (fail-closed).
- **Form regression (3):** widened hint visible on the preselected education topic; reason
  select and FAQ still render.
- **Footer staging (2):** on `/technology` every footer contact link is
  `?intent=enterprise`; on `/` every one is `?intent=partnership`.
- **Route regression (9):** all nine probed routes return 200.

`[ANALYTICS_FALLBACK]` noise in server logs is expected — local Postgres is down.

---

## 7. Gates

| Gate | Result |
|---|---|
| `npm run typecheck` | ✅ exit 0 |
| `npm run lint` (`--max-warnings=0`) | ✅ exit 0 |
| `npm test` | ✅ **125/125**, 18 files |
| `npm run build` | ✅ exit 0 |

Build ran after the final source change (footer `StageLink`); typecheck/lint/test were
re-run after the last source change and after temp-file cleanup. One intermediate lint run
failed only because the phase's own probe script sat in the repo root (`eslint .` lints
it) — the script was deleted and lint is clean.

---

## 8. Deferrals and non-goals

- **No new funnel** — G12 closed as deliberate per §6.3. Newsletter/subscription remain
  absent; the written commitments are preserved verbatim.
- **`internship` intent** — accepted by the API, unreachable from the UI by the founder's
  choice (hint widened instead). If applications ever become a real flow, the topic option
  is a one-line addition in `REASONS`.
- **Footer nav links to non-contact routes** are unchanged navigation; only conversion
  links (`/contact`) were staged.
- **`aria-current`, mega-menu focus trap (F-P3-2), axe suite (G13)** — unchanged; still
  Phase 10. This phase added no new focusable elements or motion.
- **Visual-regression snapshots** — still stale from Phase 2; `npm run test:e2e` is not a
  gate. No visual change was made in this phase (label, layout, and copy on chrome are
  byte-identical; only query strings differ).
- All changes remain **uncommitted** per instruction.
