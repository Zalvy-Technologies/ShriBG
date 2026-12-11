# V10 Phase 5 — Trust + Identity

**Status:** Complete
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` §5 (G7), §6 (decision queue), Phase 4 close
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests **95/95** ✅ · build EXIT=0 ✅

---

## 1. Scope

Phase 5 executed the identity gate the audit left blocked on a founder decision (G7), then
swept every trust claim in the repository for the same defect class Phase 4 fixed on the
homepage: statements no file in this repository can back.

| ID | Item | Outcome |
|---|---|---|
| G7 | Two credential prefixes (`ZLV-`, `ZAL-`) across 10 sites | **Resolved** — founder chose `SHR-2026-XXXX`; all sites unified |
| — | `/verify` fabricated a certificate for any `ZAL…` input | **Removed** — lookup fails closed |
| — | `/verify` shipped a 404 download link and an "OFFICIALLY VERIFIED" verdict on sample data | **Removed / relabelled** |
| — | Ledger, blockchain, tamper-proof and SHA-256-issuance claims with no implementing file | **Rewritten to repo-backed facts** |
| — | Invented "Over 80% … full-time offers" statistic + voice violations in email templates | **Removed** |
| G15 | Footer renders 550px wide inside a 390px viewport (site-wide clipping) | **Found by this phase's probe and fixed** |

18 files changed (16 modified, 2 new tests). Nothing outside this list was touched.

---

## 2. G7 — one credential format: `SHR-2026-XXXX`

### 2.1 The decision

The Brand Bible §9.4 specifies how a credential ID renders (JetBrains Mono, resolves to
`/verify`) but defines no number format, and no real issued certificate exists to preserve —
the `Certificate` model (`prisma/schema.prisma:314`) has **zero** `prisma.certificate`
references anywhere in the codebase. Three options were put to the founder:

| Option | Example | Outcome |
|---|---|---|
| `SHR-2026-XXXX` | `SHR-2026-9042` | ✅ **chosen** — same width as the retired prefixes, unmistakably SHRIBHUTI |
| `SHRIBHUTI-2026-XXXX` | `SHRIBHUTI-2026-9042` | rejected — long in tables, emails and the printed PDF |
| `SH-2026-XXXX` | `SH-2026-9042` | rejected — weakest brand signal |

**Migration risk: none.** Nothing writes certificate numbers to a database; every site below
is mock data, an email fallback string, or a display label.

### 2.2 The sweep — 10 sites, both prefixes

| File | Was | Now |
|---|---|---|
| `src/lib/email/templates.ts:200` | fallback `ZLV-2026-XXXX` | `SHR-2026-XXXX` |
| `src/app/admin/certificates/page.tsx:26,36,46` | `ZLV-2026-9042/9043/9044` | `SHR-2026-…` |
| `src/app/admin/certificates/page.tsx:74` | generator `` `ZLV-2026-${…}` `` | `` `SHR-2026-${…}` `` |
| `src/app/api/admin/certificates/[id]/route.ts:63,74,85` | `ZLV-2026-…` mocks | `SHR-2026-…` |
| `src/components/admin/admin-header.tsx:25` | `Certificate #ZLV-9482` | `Certificate #SHR-2026-9482` (year added to conform) |
| `src/app/(marketing)/verify/verify-tool.tsx:47-48` | `ZAL-2026-8942` fixture | `SHR-2026-8942` |
| `src/app/(marketing)/verify/verify-tool.tsx:35-36,71,127` | `Shribhuti-2026-X892` demo ID | `SHR-2026-X892` (map key, default value, placeholder) |

`ZAL-` was not in the audit's G7 row; it was found during this phase's inventory and swept
with the same change. A repository-wide scan for `ZLV|ZAL-` now returns **zero** matches in
`src/`, and `trust-claims.test.ts` fails the build if either returns.

---

## 3. `/verify` — integrity of the lookup itself

The tool's failures were not cosmetic: three of them let the page assert things that were
not true.

### 3.1 The fabricating fallback (removed)

```ts
} else if (query.startsWith("ZAL")) {
  // Dynamic fallback for any valid formatted certificate code
  setActiveCert({ recipientName: "Verified Graduate Student", status: "VALID", hash: hashForId(query), … });
```

Any input beginning with `ZAL` produced a "Verified Graduate Student" certificate with an
FNV-1a hash dressed as a credential. This contradicted the page's own disclaimer and the
repository's fail-closed rule (`src/app/api/v1/ai/verify/route.ts:24-25` — "fail closed
rather than inventing data"). The fallback and the now-unused `hashForId` helper were
deleted; lookup is a single map access that returns `null` on miss.

### 3.2 The lookup bug (fixed)

`handleLookup` uppercased the input, but the fixture key was mixed case
(`"Shribhuti-2026-X892"`), so **the page's own default example returned "Certificate Not
Found"**. Fixture keys are now stored upper-case, matching the normalisation the lookup
already performs. `verify-tool.test.tsx` pins this with a case-insensitive round trip.

### 3.3 The 404 download link (removed)

The result card linked to `/api/v1/verify/{id}?download=true`. No such route exists — the
only verify endpoint is `POST /api/v1/ai/verify`. Per the founder's decision the button was
removed rather than built out: a public download route serving mock records is worse than
none. The PDF generator (`src/lib/certificates/generator.ts`) stays where it is, behind the
admin flow that already calls it.

### 3.4 Verdict labelling and dead links

| Was | Now | Why |
|---|---|---|
| Badge `OFFICIALLY VERIFIED & AUTHENTIC` | `SAMPLE RECORD` + line "Sample record — not an issued credential" | the records are fixtures; the badge contradicted the disclaimer beneath it |
| "View Verified GitHub Repository" → `github.com/shribhuti-labs/...` | plain text project title | the org returns **404** (checked); a "Verified" label on a dead link is the opposite of proof |
| Pill "Official Credential Registry" | "Credential Verification" | "Official" asserts a registry that does not exist in this build |
| Disclaimer "…production verification runs against the issued credential ledger" | "Lookup runs against this local sample set, not an issued-credential database." | there is no issued-credential ledger; the sentence claimed one |
| `Cryptographic Ledger Hash` label | `Verification Hash` | matches the field name used by the generator and admin tables |
| Subhead "Verify authentic … diplomas" | "Look up … by certificate ID" | "authentic" is a verdict the tool cannot render |

The lookup input also gained `aria-label="Certificate ID"` (it had a placeholder only).

### 3.5 Trust cards — three untraced claims replaced

| Was | Now | Backed by |
|---|---|---|
| "Cryptographically Signed — …unique cryptographic hash registered on our immutable ledger" | "Hash-Recorded Credentials — every credential prints its verification ID and hash on the issued document, and each ID resolves on this page" | `generator.ts:341,343,382,448` (ID, hash, verify URL printed on the PDF) |
| "Industry Recognized — built to the bar of technical hiring panels" | "Reviewed to Internal Standard — each record shows the track, completion date, and skills reviewed" | fields the record actually carries |
| "Instant Auth — instant 1-click verification of candidate skills and code" | "Fail-Closed Lookup — a lookup returns a record only when the ID matches; unmatched IDs are reported as unverified rather than assumed valid" | `verify/route.ts:24-47` (the endpoint's actual behaviour) |

---

## 4. Claim traceability sweep

Phase 4 proved the pattern on the homepage (`security-claims.test.ts`); Phase 5 applied it to
every credential and trust surface. Each row was read from source before it was rewritten.

| Location | Was | Now |
|---|---|---|
| `src/lib/ai/knowledge.ts:46-48` | "backed by SHA-256 cryptographic hashes and indexed in an immutable public ledger" | verification ID + hash printed on the document and QR code, resolvable at `/verify`; unmatched IDs reported as not verified |
| `src/lib/ai/knowledge.ts:31-32,40` | "issue/earn SHA-256 verified credentials", "cryptographic completion credentials" | "verifiable credentials" |
| `src/data/knowledge/certificates-guide.md` | "cryptographically signed"; SHA-256 "computed over the student's name, track, score, and issue timestamp"; "Issuer Digital Signature" | rewritten — ID format, hash, QR, `/verify`, and the fail-closed API contract (no code computes a digest over certificate fields, and nothing signs one) |
| `src/data/knowledge/platform-overview.md:9` | "Tamper-proof SHA-256 digital certificate verification" | "Credential IDs and verification hashes, checked at `/verify`" |
| `src/data/knowledge/engineering-accelerator.md:9` | "Earn an immutable SHA-256 verified credential" | "Earn a completion credential with a verification ID and hash" |
| `src/lib/ai/prompts.ts:49-53` | "blockchain and cryptographic … assistant", "tamper-proof credential network", "Reassure employers … authenticity protocols" | verification assistant; "never assert a certificate is authentic unless a matching record is returned" |
| `src/lib/ai/agents.ts:70,74` | "Cryptographic certificate validation", capability "Authenticity Proof" | "Certificate lookup and hash format verification", capability "Verification Lookup" |
| `src/app/api/v1/ai/verify/route.ts` | "configured verification ledger" (4 messages) | "verification record store" — the endpoint fails closed either way; it must not imply a ledger exists |
| `src/app/admin/audit-logs/page.tsx:143-146` | "System Audit Trail Ledger", "Immutable security ledger" | "System Audit Trail", "Structured security events … trace IDs, and client IPs" (`audit-logger.ts` emits to structured console logs; nothing makes them immutable) |
| `src/app/admin/certificates/page.tsx:111` | "No matching verified hash found in system ledger" | "…in certificate records" |
| `src/lib/email/templates.ts:217` | "cryptographically signed and verifiable by any employer" | "carries a verification ID and hash, and any employer can check it at the verification link above" |
| `src/lib/certificates/generator.ts:390` | "Scan to verify authenticity" | "Scan to verify this credential" |
| `src/app/(marketing)/verify/page.tsx:9` | metadata "Verify authentic Shribhuti credentials" | "Look up Shribhuti credentials …" |

Kept as-is, because they are true and traceable: the CSP nonce and CSRF "cryptographically
random token" wording (`proxy.ts`, `csrf.ts`), the security-controls copy from Phase 4, and
`trust.ts`'s "100% Credentials verifiable" (structural — every credential carries an ID).

### 4.1 Email copy — invented number and voice

`src/lib/email/templates.ts` carried one invented statistic and the banned voice:

- **"Over 80% of Shribhuti interns receive full-time offers"** → deleted (no data source
  exists anywhere in the repository; the no-invented-numbers rule is absolute).
- Three exclamation marks (`Welcome to your project…!`, `Congratulations…!`, `…to Shribhuti!`)
  and five emoji (`🎉 🎓 ✅ 📥 📝`) removed from the six templates.

---

## 5. Tests added

| File | Count | Asserts |
|---|---|---|
| `src/__tests__/unit/trust-claims.test.ts` | 4 | `SHR-\d{4}-[A-Z0-9]{4}` present at all five issuance surfaces; generator prints `/verify?id=` with no hardcoded prefix; banned-pattern scan over every `.ts/.tsx/.md/.css` file in `src/` (skipping `__tests__`) for `ZLV-`/`ZAL-`, `immutable`, `blockchain`, `tamper-proof`, `cryptographically signed`, `OFFICIALLY VERIFIED`, invented `Over N%` / `N% of interns…` statistics; completion email uses `SHR-` with no `!`, no emoji, no `80%` |
| `src/__tests__/components/verify-tool.test.tsx` | 3 | sample ID resolves case-insensitively and is labelled a sample record; unknown well-formed ID fails closed; a retired `ZAL-` ID never synthesises a recipient |

Suite: **88 → 95 tests, 15 → 17 files.**

---

## 6. G15 — footer clipping, found by this phase's probe

The Phase 5 browser probe measured elements past the 390px viewport rather than trusting
`documentElement.scrollWidth` (which reports 0 because `overflow-x: clip` hides the damage).
That surfaced a defect the Phase 1 audit and Phase 4 probe both missed, on **every page**:

**Diagnosis** — `footer.tsx:48` used `grid gap-12` with **no** `grid-cols-*`, while both
children carry `col-span-12` (plus `md:col-span-5/7`, `lg:col-span-4/8`). The spans force 12
implicit columns, and `gap-12` applies between all of them: 11 × 48px = **528px of gap
before any content**. At a 390px viewport the columns collapse to 0 and the footer renders
550px wide, clipped by `overflow-x: clip` — the DIVISIONS and LEGAL columns were unreadable
on mobile.

**Fix** — one line: column gap drops below `md` (`gap-x-4`, 11 × 16 = 176px) while the row
gap and the `md+` column gap stay at the original 48px.

**Proof** — footer geometry captured before and after at four widths:

| Width | Before | After |
|---|---|---|
| 390 | brand/nav **528px**, `body.scrollWidth` **550** (clipped) | brand/nav **347px**, `body.scrollWidth` **390** ✅ |
| 768 | brand 320, nav 706, 4 cols `152.406px` | **identical** (byte-for-byte) |
| 1024 | brand 434, nav 949, 4 cols `213.203px` | **identical** |
| 1440 | brand 631, nav 1344, 4 cols `312px` | **identical** |

Vertical rhythm (all y-offsets and heights) is unchanged at every width. Registered as
**G15** in the Phase 1 gap register with status ✅ fixed.

---

## 7. Browser verification

Local standalone build on `:3199`, Playwright:

- **Main probe — 23/23:** `/verify` 200 · default ID `SHR-2026-X892` · sample resolves to
  `SAMPLE RECORD` · "not an issued credential" line present · resolved ID `SHR-2026-X892` ·
  zero `/api/v1/verify/` links · unknown ID fails closed · no fabricated recipient · retired
  `ZAL-` ID fails closed · page free of `officially verified` / `immutable` / `blockchain` /
  `tamper-proof` / `zlv-` · input has `aria-label` · 0px overflow desktop and mobile ·
  `/admin/certificates` 200 showing `SHR-2026-9042`, no `ZLV-` · `/admin/email-templates`
  200 with no `ZLV-` and no `80%`.
- **Mobile re-probe:** elements past 390px = **none** (was: 8 footer elements at 550px).
- **Responsive check:** 1440px → 7 header links, no hamburger, footer 4 columns, right edge
  1440; 390px → hamburger, footer 2 columns, right edge 390.
- Screenshots captured (dark/light, desktop/mobile, sample and not-found states) and
  reviewed; the mobile result card shows the sample label, the demo line, and no verdict
  language.

`[ANALYTICS_FALLBACK]` noise in server logs is expected — local Postgres is down.

---

## 8. Gates

| Gate | Result |
|---|---|
| `npm run typecheck` | ✅ exit 0 |
| `npm run lint` (`--max-warnings=0`) | ✅ exit 0 |
| `npm test` | ✅ **95/95**, 17 files |
| `npm run build` | ✅ exit 0, 23 pages |

All four were re-run sequentially after the final source change (the footer fix); a
concurrent run of all four was killed by the OS and is not counted.

---

## 9. Deferrals and non-goals

- **Public PDF download route** — button removed, not rebuilt. Revisit only when real
  issuance exists; the generator stays behind `GET /api/admin/certificates/[id]`.
- **Real certificate issuance** — `Certificate` model remains unused; deploy still needs
  `npx prisma db push`. Tracked with Phase 10.
- **Axe suite (G13)** — unchanged, still Phase 10. Accessibility parity for this phase:
  `aria-label` on the lookup input, keyboard-reachable form, all probe copy verified.
- **Legacy `ZALVY` references** outside `src/` (`public/icons/APPLE-ICON.md`,
  `.env.example`, `docker-compose.yml`, the `0001_initial_schema.sql` header) — left alone;
  they belong to G11 (Phase 11) and the Phase 7 identity audit.
- **Visual-regression snapshots** — still stale from Phase 2; `npm run test:e2e` is not a
  gate. The footer fix is covered by the geometry table in §6 instead.
- All changes remain **uncommitted** per instruction.
