# V10 Phase 4 — Homepage Rebuild

**Status:** Complete
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` §3.2 (F-B), §3.3 (F-C), §3.4 (F-D), §5 (G4, G5, G6)
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests **88/88** ✅ · build 23 pages ✅

---

## 1. Scope

The homepage was audited at 13 of the brief's 14 sections (F-B) with three open items in the
gap register. This phase executed exactly those:

| ID | Item | Outcome |
|---|---|---|
| G5 | Security section does not exist | **Built** — six controls, every claim traced to a file that implements it |
| G4 | No testimonial component or data source | **Built and gated** — component + `TESTIMONIALS` array (empty), renders `null` |
| G6 | Hero subhead is a list, not a promise | **Rewritten** — founder chose option A of three presented |

Nothing else on the homepage changed. Sections already at standard were not touched
(§4 of the audit lists them as "do not rebuild").

---

## 2. G5 — Security section

### 2.1 The fabrication constraint and how it was met

The audit blocked this section on "real controls documentation (cannot be fabricated)". The
resolution: **document only what the repository itself implements**, with each claim traced to
the file that implements it.

New data source `src/data/security.ts` carries a qualification rule mirroring `proof.ts`:

> A control may appear here only when it is implemented in this repository and each claim can
> be traced to the file that implements it. `evidence` records that trace and is asserted to
  exist by `security-claims.test.ts`, so a refactor that deletes a control fails the suite
  instead of quietly leaving a false claim on the homepage.

### 2.2 The six controls, and the evidence behind each

Every line below was read from source before it was written — no control was inferred from a
comment or an aspiration.

| Control | Claim | Verified in |
|---|---|---|
| Content Security Policy, per response | 16-byte `crypto.getRandomValues` nonce per request; `script-src 'self' 'nonce-…'`; `frame-ancestors 'none'`; report URI | `src/proxy.ts` |
| CSRF verification on every mutation | Double-submit token checked on POST/PUT/PATCH/DELETE; 403 before any handler; `SameSite=Strict` cookies | `src/proxy.ts`, `src/lib/security/csrf.ts` |
| Rate limiting on API traffic | 100 requests/minute per client on `/api/*`; 429 with standard retry headers | `src/proxy.ts`, `src/lib/security/rate-limit.ts` |
| Hardened response headers | `X-Frame-Options: DENY`, `nosniff`, strict referrer policy, `Permissions-Policy` denying camera/microphone/geolocation, HSTS 1-year preload in production | `src/proxy.ts` |
| Role-based administration | Session role resolves access; every admin route `noindex, nofollow` at layout level | `src/lib/security/auth.ts`, `src/app/admin/layout.tsx` |
| First-party, cookieless measurement | Cookieless ingestion; no identifiers stored; client addresses used for rate limiting only; paths stripped of query/hash before write | `src/app/api/analytics/route.ts`, `src/app/api/vitals/route.ts` |

**Claim discipline:** the analytics wording is deliberately narrower than the admin dashboard's
own "No IPs, no cookies" line — the code shows addresses are *read* for rate limiting and never
written, so the homepage says exactly that. No claim depends on infrastructure this codebase
does not control (no "encryption at rest", no "penetration tested", no compliance badges).

### 2.3 Composition

`SecuritySection` (`src/components/sections/security-section.tsx`) renders as six cards in a
3×2 grid using the established card idiom (`border-border bg-surface rounded-2xl`), with a
closing link to the Data Processing Agreement — a real page, so the reader who wants the
formal document lands on one. Placement: after `Testimonials`, immediately before `MidPageCta`,
so the security answer sits directly above the mid-page ask.

---

## 3. G4 — Testimonials, gated

`src/data/proof.ts` gains a `Testimonial` interface (`quote`, `name`, `role`, `organisation`),
a qualification rule ("a real person, approved under their own name… anonymous quotes and
invented attributions do not qualify"), and `TESTIMONIALS: Testimonial[] = []`.

`src/components/sections/testimonials.tsx` follows the `EvidenceSection` contract exactly:
**empty array → returns `null`**. The homepage therefore renders no testimonial markup at
all today, which is the correct state — there are no attributable quotes, and there will not
be until a named person approves one. Filling the array lights the section up with no
component changes.

The proof-gate header comment now names all three gated surfaces: `EvidenceSection`,
`Testimonials`, `LogoWall`.

---

## 4. G6 — Hero subhead (founder sign-off)

**Before (F-D: "a list of offers rather than a promise"):**

> Shribhuti Group creates intelligent technology, develops practical talent, and builds
> scalable ventures — four divisions, one engineering standard.

**After (option A, chosen by the founder from three candidates):**

> Four divisions, one engineering standard — the systems, talent, and companies that follow,
> built to outlast the engagement that created them.

Why A: it converts the list into a longevity claim, and "outlast the engagement that created
them" echoes the shipped `ENGAGEMENT` narrative in `src/data/trust.ts` (Understand → Build →
Operate, "built to outlive the engagement that created it") — the promise is consistent with
what the site already commits to lower on the same page. All three candidates passed the ban
list (no banned words, no exclamation marks, structural claims only).

**Deliberately not changed:** `statement.tsx` opens with the same three-verb sentence as the
body of its own section ("Technology. Talent. Transformation."). The audit flagged the hero
only; in the Statement section the line is the *subject* of an expanded claim, not a subhead.
Flagged for Phase 6 review rather than changed here.

---

## 5. Homepage composition after this phase

```
Hero (+ approved subhead) → TrustBand → Statement → DivisionsIndex → CapabilityGrid
→ OperatingStandard → EvidenceSection (gated, null) → Testimonials (gated, null)
→ SecuritySection (new, 6 cards) → MidPageCta → Principles → InsightsTeaser
→ VisionQuote → LogoWall (gated, null) → GroupCta
```

Rendered sections: 12 active + 3 proof-gated. The narrative comment in
`src/app/(marketing)/page.tsx` was updated to match.

---

## 6. Verification

Browser checks against the production build — **7/7 passed**:

| Check | Result |
|---|---|
| Homepage HTTP 200 | ✅ |
| Hero subhead is the approved line | ✅ |
| `#security` present with exactly 6 control cards | ✅ |
| DPA link present in section | ✅ |
| `#testimonials` absent while proof array empty | ✅ |
| Mobile (390px): horizontal overflow | ✅ 0px |
| Screenshots reviewed — dark desktop, light desktop, mobile | ✅ renders correctly |

Unit tests added (`src/__tests__/unit/security-claims.test.ts`, 4 cases):

1. Controls carry non-empty structural copy — plus a local ban-list/`!` assertion so the
   security copy cannot drift from the voice rules.
2. **Every `evidence` file exists** in the repository (8 paths asserted).
3. `TESTIMONIALS` stays empty until real quotations exist.
4. `<Testimonials />` returns `null` while the array is empty.

---

## 7. Gates

| Gate | Result |
|---|---|
| `npm run typecheck` | ✅ |
| `npm run lint` (`--max-warnings=0`) | ✅ |
| `npm test` | ✅ **88/88**, 15 files (84 prior + 4 new) |
| `npm run build` | ✅ 23 static pages |

## 8. Known deltas and deferrals

- **G4 remains data-blocked** — the section ships gated; it lights up only when a named,
  permissioned quote exists. No substitute (no placeholder quotes, no "— Client, CEO" style
  filler) may ever be added.
- **F-D part 2 (ban-list test covers FAQ only)** → Phase 6: extend the regex gate to marketing
  prose once the full copy pass is in.
- **`statement.tsx` triad sentence** → Phase 6 review (see §4).
- **Visual-regression snapshots** remain stale (carried from Phase 2).
- Local Postgres down during this phase: analytics fell back to `[ANALYTICS_FALLBACK]`; no
  bearing on the homepage's static output.
