> **Legacy document (ZALVY era, pre-rebrand).** Retained for history only; not current guidance.
> Current canon: `docs/SHRIBHUTI_BRAND_BIBLE.md`, `docs/V10_PHASE1_WEBSITE_AUDIT.md`, and the `V10_PHASE*` records. Index: `docs/LEGACY_DOCUMENTATION.md`.

# ZALVY I18N ARCHITECTURE

Date: 2026-09-15

## Current State

No translation system
Locale hardcoded to en_US
No locale-aware formatting

## Recommendations

Use Intl API for dates/numbers
Store timestamps in UTC
Avoid hardcoded +91 phone display globally
Centralize strings

Status: ARCHITECTURE DOCUMENTED, NOT IMPLEMENTED
