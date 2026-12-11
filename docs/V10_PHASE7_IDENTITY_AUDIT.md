# V10 Phase 7 — Identity System Audit

**Status:** Complete
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` §3.5 (F-E), §6.5 decision
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests **125/125** ✅ · build EXIT=0 ✅

---

## 1. Scope

§6.5 resolved Phase 7 as an **identity-system audit**: verify mark usage consistency
across all surfaces, document variants/clear-space/rules in the Brand Bible, draw no new
marks. This report is that audit — evidence table first, findings second, fixes third.
The geometric serpentine S (`logo.tsx`) remains the only mark in the repository.

Files changed: `src/lib/email/templates.ts`, `src/lib/certificates/generator.ts`,
`public/icons/APPLE-ICON.md`, `docs/SHRIBHUTI_BRAND_BIBLE.md` (§3.11 added). Nothing else.

---

## 2. Surface verification (the evidence)

### 2.1 One mark, three artwork files, zero competitors

A repository-wide scan for the canonical path
(`M30 8 H17 A6 6 0 0 0 17 20 H23 A6 6 0 0 1 23 32 H10`) returns exactly:

| File | Rendering |
|---|---|
| `src/components/layout/logo.tsx:62` | inline SVG, `currentColor` chrome gradient (canon, Brand Bible §3.2) |
| `public/icons/favicon.svg` | same path, `#E9EBEE` on `#06070B`, 9px rounded tile |
| `public/icons/apple-touch-icon.svg` | same path, square tile |

`public/og/shribhuti-og.svg` composes the mark with the same gradient language
(`markChrome`), 1200×630. No second mark, no alternate lockup, no image-file logo
anywhere in `src/`.

### 2.2 Rendered lockups

| Surface | Component | Width | Check |
|---|---|---|---|
| Header (desktop) | `<Logo />` | 30px mark | matches §3.3 default |
| Header (mobile drawer) | `<Logo markOnly />` | 30px | mark-only rule (§3.3) |
| Footer | `<Logo />` | 30px | ✓ |
| Hero plate | `<Logo markOnly width={172} />` | 172px | mark-alone, unlimited max (§3.5) |
| Login panel | `<Logo />` | 30px | ✓ |

Wordmark renders `font-display` → `--font-display` → **Inter** (tokens.css:9-11),
matching §3.3 ("Inter semibold 15px / Inter medium 8px") and §4.1. Descriptor rule
holds: `SHRIBHUTI` over `GROUP` everywhere, divisions never inside the parent lockup.

### 2.3 Provisioning chain

`layout.tsx` icons → favicon + apple SVG · `manifest.ts` → favicon (name
"SHRIBHUTI GROUP — Building What Comes Next.", theme `#06070B`) · `site.ts:30` ogImage
→ `json-ld.ts:28` Organization logo. All present, all routed through one source file.

---

## 3. Findings

| ID | Finding | Severity | Disposition |
|---|---|---|---|
| I-1 | **Email wordmark was off-brand cyan.** `.logo` used `#7ce2f0` at weight 700, tracking −0.02em — a colour that appears in no token, against §3.6 ("electric blue is never applied to the logo… four treatments, nothing else") | High (every transactional email) | **Fixed** |
| I-2 | **Email wordmark dropped the descriptor.** Header read "Shribhuti" alone — §3.3: "the parent mark always carries `GROUP`"; §3.7 lists dropping it as misuse | High | **Fixed** |
| I-3 | **Email CTA and links were off-brand blues.** Button gradient `#7ce2f0 → #60a5fa`; footer/inline links `#60a5fa` — neither is a token (iris is `#3B82F6` dark / `#2563EB` light) | High | **Fixed** — button now §7.5 light-mode CTA (ink fill, white type); links now `#2563EB` underlined per §7.5 |
| I-4 | **Email tagline was an unauthorised line.** "Building Intelligent Systems. Empowering Future Talent." exists nowhere else in the repository or the Brand Bible | Medium | **Fixed** → the brand promise, "Building What Comes Next." (§1.6) |
| I-5 | **Certificate QR modules were off-brand cyan** (`#7ce2f0`) while every other PDF colour used the brand constants (`BRAND_ACCENT` platinum, `BRAND_IRIS` `#3B82F6`) | Medium | **Fixed** → `#E9EBEE` (platinum) |
| I-6 | **`public/icons/APPLE-ICON.md` still said "for ZALVY"** — the last legacy brand string in a brand-facing document (Phase 5 deferral) | Medium | **Fixed** — rewritten with correct artwork facts (40×40 viewBox, square tile) |
| I-7 | **`Organization.logo` points at the OG card** (1200×630). Rich-result guidance wants a near-square logo ≥112px; the Bible's own §3.5 app-icon spec (1024px canvas) is the natural source | Low (no deployed URL yet) | **Recorded** — needs a generated square PNG asset; asset generation is a founder/design step, not an audit fix |
| I-8 | **Email layout deviates from §7.5**: centred text header inside a card vs. "primary lockup 160px wide, top-left, linking home"; card surfaces vs. "no cards in email"; header gradient vs. `#06070B` | Low (structural, six templates) | **Recorded** — colour/descriptor identity was corrected (I-1…I-4); restructuring the header block is a visual redesign the founder should see before it ships |
| I-9 | **Admin chrome carries no mark** — text-only brand, demo identity ("Alex Drake") | None | **By decision** — internal surface; recorded in the inventory |
| I-10 | **Dev-internal `zalvy` database names** in `.env.example` / `docker-compose.yml` | None (no runtime surface) | **Accepted** — renaming would orphan any local database for zero visible gain; re-evaluate only if a public deploy story includes these files |

Not findings: `.env.example`/`docker-compose` are covered by I-10; `#60a5fa`-class
status-badge blues in email are functional status colours, not brand chrome; the
certificate's demo recipient fixtures were handled in Phase 5.

---

## 4. Fixes applied

```diff
- .logo { color: #7ce2f0; font-size: 28px; font-weight: 700; letter-spacing: -0.02em; }
+ .logo { color: #F0F1F3; font-size: 24px; font-weight: 600; letter-spacing: 0.055em; text-decoration: none; display: inline-block; }

- <div class="logo">Shribhuti</div>
- <div class="tagline">Building Intelligent Systems. Empowering Future Talent.</div>
+ <a href="https://shribhuti.com" class="logo">SHRIBHUTI GROUP</a>
+ <div class="tagline">Building What Comes Next.</div>

- .btn { … background: linear-gradient(135deg, #7ce2f0 0%, #60a5fa 100%); color: #07090d; … }
+ .btn { … background: #111216; color: #ffffff; … }          ← §7.5 light CTA

- .footer-links a { color: #60a5fa; text-decoration: none; … }
+ .footer-links a { color: #2563EB; text-decoration: underline; … }   ← §7.5 light accent
  (3 inline detail-row links: #60a5fa → #2563EB)

- QRCode color.dark: "#7ce2f0"
+ QRCode color.dark: "#E9EBEE"                                  ← BRAND_ACCENT
```

`APPLE-ICON.md` rewritten (brand + artwork facts). **Brand Bible §3.11 added** — the
shipped identity surface inventory (the §6.5 documentation deliverable): twelve surfaces,
their variant, artwork source, and status; plus the verification method and the rule that
the §3.2 path string must always equal `logo.tsx`. Clear-space (§3.4), sizing (§3.5),
colour treatments (§3.6), and misuse (§3.7) already existed and were re-verified against
the build rather than rewritten.

---

## 5. Gates

| Gate | Result |
|---|---|
| `npm run typecheck` | ✅ exit 0 |
| `npm run lint` (`--max-warnings=0`) | ✅ exit 0 |
| `npm test` | ✅ **125/125**, 18 files |
| `npm run build` | ✅ exit 0 |

No test references the email logo, tagline, or QR colour (checked before editing);
the Phase 5 voice/claim tests over `templates.ts` still pass unchanged.

---

## 6. Deferrals

- **I-7** square logo PNG for `Organization.logo` — founder/design step (sharp command
  documented in `generate.md`; source artwork already exists).
- **I-8** email header redesign to §7.5 — visual change across six templates; needs
  founder sign-off.
- **I-10** dev database names — accepted.
- No new marks, no artwork regeneration, no font changes — §6.5 held.
- All changes remain **uncommitted** per instruction.
