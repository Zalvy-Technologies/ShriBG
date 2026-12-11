# V10 Phase 12 — Global: English-First Acceptance

**Status:** Complete
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` §3.11 gap 4, §5 G14
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests **173/173** (21 files) ✅ · build EXIT=0 ✅

---

## 1. Scope

G14 is an **acceptance, not a build**: the site is English-only by design, and Phase 12's
job is to verify that the English-only state is *complete and intentional* — nothing
half-localized, nothing awaiting a locale that will never come — then record the decision
and its re-check triggers so a future contributor does not mistake the absence for an
oversight. No code ships except four regression guards.

## 2. Verification evidence (all checked this phase)

| Surface | State | Evidence |
|---|---|---|
| Root language | `<html lang="en">` | `src/app/layout.tsx:130` |
| Locale constant | `site.locale: "en_US"` — single value, no per-route override | `src/lib/site.ts:12` |
| OpenGraph locale | `og:locale` emitted from `site.locale` on every route | `src/lib/page-metadata.ts` |
| hreflang / `x-default` | **Zero occurrences in `src/`** (excluding tests) | automated guard below |
| i18n runtime | **No** `next-intl`, `react-intl`, `lingui`, `i18next`, `react-i18next` in `package.json` | automated guard below |
| Locale routing | No `middleware.ts` locale detection, no `src/i18n/`, `src/locales/`, `messages/` | filesystem verified |
| Non-Latin copy | Zero CJK/Devanagari/Cyrillic/Arabic/Hangul/Kana codepoints anywhere in `src/` | scan this phase |
| Number formatting | `Intl.NumberFormat("en-US")` / `toLocaleString()` defaults — admin surfaces only | `admin/analytics`, `admin/blog`, `admin/notifications` |
| Switcher / region pages | None shipped, none referenced in nav or footer | Phase 3 IA record |
| Legacy i18n plan | `docs/ZALVY_I18N_ARCHITECTURE.md` banner-marked legacy (Phase 11) | `docs/LEGACY_DOCUMENTATION.md` |

**Conclusion:** the English-only state is total — there is no partial localization to
finish and no scaffolding to remove. This matches the Phase 1 audit finding (line 231:
"English-only, single locale, no i18n scaffolding") and closes F-K gap 4.

## 3. The acceptance (binding for v1)

> **SHRIBHUTI GROUP ships English-first, single-locale (`en_US`, `lang="en"`), for
> version 1.** There is no hreflang because there is nothing to alternate to; there is
> no switcher because there is nothing to switch to. Any future locale work is a new
> phase with its own scope — not an unfinished item on this one.

## 4. Re-check triggers (when this acceptance must be revisited)

1. **A second language is proposed** — the moment copy is translated, hreflang +
   `x-default` become required on every alternate, and the sitemap must split by locale.
2. **A regional entity or address ships** (office, legal entity, pricing in a local
   currency) — local-business structured data and locale-specific legal pages apply.
3. **`site.locale` changes** — the guards in `seo.test.ts` fail on purpose.
4. **Any `hreflang` string appears in `src/`** — guard fails; either finish the
   localization phase or remove the half-wire.

Until one of those fires, this record stands as the answer to "where is the i18n?".

## 5. Guards added

Four tests in `src/__tests__/unit/seo.test.ts` (`English-first acceptance (G14, Phase 12)`):

1. root layout declares `lang="en"`;
2. `site.locale === "en_US"`;
3. no `hreflang` string anywhere in `src/` outside tests;
4. no i18n runtime library in `package.json` dependencies.

They run inside the standard `npm test` gate — drifting from English-first (in either
direction: accidental half-wiring, or a locale pin change) now fails CI with a named
reason instead of surviving review.

## 6. Gates

| Gate | Result |
|---|---|
| `npm run typecheck` | ✅ exit 0 |
| `npm run lint` (`--max-warnings=0`) | ✅ exit 0 |
| `npm test` | ✅ **173/173**, 21 files (+4 G14 guards) |
| `npm run build` | ✅ exit 0 |

No runtime probe needed — no rendered surface changed this phase (tests only).
All changes remain **uncommitted** per instruction.
