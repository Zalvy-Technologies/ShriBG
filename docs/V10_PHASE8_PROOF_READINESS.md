# V10 Phase 8 — Proof-Collection Readiness

**Status:** Complete
**Depends on:** `docs/V10_PHASE1_WEBSITE_AUDIT.md` §3.3 (F-C), Phase 4 close (G4/G5 gates)
**Gates at close:** typecheck ✅ · lint (`--max-warnings=0`) ✅ · tests **135/135** ✅ · build EXIT=0 ✅

---

## 1. Scope

Phases 4 and 5 closed G4/G5 as **gated**: components exist, data arrays ship empty,
nothing may be fabricated. What never existed is the path from *real, permissioned proof*
to *shipped entry* — the collection system itself. Phase 8 stands it up. Nothing was
added to any proof array; the site renders exactly what it rendered before.

Files changed: `src/lib/proof-validation.ts` (new), `src/__tests__/unit/proof-schema.test.ts`
(new), `docs/PROOF_COLLECTION_SYSTEM.md` (rewritten), `docs/PROOF_GAP.md` (superseded pointer).

---

## 2. What was already correct (not rebuilt)

- `src/data/proof.ts` — typed `CaseStudy` / `PartnerLogo` / `Testimonial` with the
  qualification rules written as prose in the file header; all three arrays empty.
- `src/data/security.ts` — six shipped controls, each with an `evidence` file list.
- Components (`EvidenceSection`, `Testimonials`, `LogoWall`, `SecuritySection`) all
  return `null` on empty input — verified by `proof.test.tsx`.
- Enforcement that already existed: evidence-file existence + testimonial tripwire
  (`security-claims.test.ts`), banned-vocabulary scan (`proof.test.tsx`, `trust-claims.test.ts`).

## 3. What Phase 8 added

### 3.1 Executable qualification rules — `src/lib/proof-validation.ts`

The prose rules in `proof.ts` are now functions returning named problems
(`string[]`, empty = complete):

| Validator | Enforces |
|---|---|
| `validateCaseStudy` | all five frame fields present; metric shape; **`metric.value` may not begin "up to"** — the estimates rule from `proof.ts` is now a test failure, not a hope |
| `validateTestimonial` | attribution complete; quote ≥20 chars; **anonymous names rejected** |
| `validatePartnerLogo` | name present; `href` (if any) must be absolute http(s) |
| `validateSecurityControl` | title; body >40 chars (mirrors the existing claim test); evidence list non-empty |

Deliberately **not** validated: truth, permission, and evidence-file existence (the last
needs the filesystem and already lives in `security-claims.test.ts`). Structure is what
machines check; permission is the human step this document governs.

### 3.2 Test suite — `src/__tests__/unit/proof-schema.test.ts` (10 tests)

1. **Live arrays** — every shipped entry passes its validator. The three proof arrays are
   empty (trivially green by design); the six security controls give this real coverage
   today, so a malformed control edit fails immediately.
2. **Fixtures** — a complete case study passes; each violation is rejected with its field
   named: missing fields, "up to" metric, anonymous/short testimonial, relative logo URL,
   under-specified security control.

Fixture data exists only inside the test file and can never render — the no-invented-proof
rule governs shipped surfaces, and no shipped surface changed.

### 3.3 The collection guide — `docs/PROOF_COLLECTION_SYSTEM.md` (rewritten)

The 2026-09-15 legacy version (four generic headings) is replaced with the current-era
procedure: what exists (array → component → enforcing test table), the qualification rules
per array, the five-step add-an-entry procedure, the **tripwire protocol**, the collection
pipeline, the standing gap, and the prohibitions. `PROOF_GAP.md` now points at it and
keeps its historical baseline.

### 3.4 The testimonial tripwire — documented, not weakened

`security-claims.test.ts` asserts `TESTIMONIALS` has length 0. Phase 8 keeps it: the first
real quotation cannot enter the site by accident. The guide (§4) makes the protocol
explicit — add the approved quote and retire that assertion **in the same commit**, with
the approval recorded.

---

## 4. Gates

| Gate | Result |
|---|---|
| `npm run typecheck` | ✅ exit 0 |
| `npm run lint` (`--max-warnings=0`) | ✅ exit 0 |
| `npm test` | ✅ **135/135**, 19 files (+10) |
| `npm run build` | ✅ exit 0 |

---

## 5. Deferrals

- **Actual proof collection** (interviews, permissions, logos) is founder/business work —
  the system accepts it the moment it exists; §6 of the guide records the standing gap.
- **Security-control additions** need no new machinery: evidence tracing and structural
  validation both run today.
- All changes remain **uncommitted** per instruction.
