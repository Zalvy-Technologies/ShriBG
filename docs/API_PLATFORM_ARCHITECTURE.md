> **Historical document (pre-V10 snapshot, 2026-09-15).** Describes the product as it
> stood before the V10 programme; verify every claim against the code before relying on it.
> Current canon: `docs/INDEX.md`; programme record: `docs/V10_PHASE1_WEBSITE_AUDIT.md` and
> the `V10_PHASE*` files.

# API PLATFORM ARCHITECTURE

Date: 2026-09-15

## Existing API Inventory

/v1/agents GET/POST
/v1/leads GET/POST
/v1/ai/* routes: verify, resume, recommend, knowledge, interview, chat, assess
/api/vitals
/api/health
/api/csp-report
/api/admin/*

## Authentication

Session-based, API key not detected
withApiHandler middleware used

## Versioning

/v1 prefix present

## Rate Limiting

Implemented per endpoint via withApiHandler

## Tenant Isolation

User/Company model present
Server-side authorization required

## Public API Status

NOT FULLY EXPOSED
Internal APIs exist, developer platform not formalized

Recommendations:

- Formal API inventory
- OpenAPI spec
- Developer portal
- API key management
