> **Historical document (pre-V10 snapshot, 2026-09-15).** Describes the product as it
> stood before the V10 programme; verify every claim against the code before relying on it.
> Current canon: `docs/INDEX.md`; programme record: `docs/V10_PHASE1_WEBSITE_AUDIT.md` and
> the `V10_PHASE*` files.

# COLLABORATION SECURITY MODEL

Date: 2026-09-15

## Tenant Isolation

User resources isolated by userId
Company resources isolated by companyId
Server-side authorization required

## IDOR Prevention

All API routes must validate ownership
Never trust client-supplied IDs

## AI Isolation

No AI agents/automations detected in schema
No cross-tenant AI context risk currently

## Invitations

CompanyMember provides membership
No generic invitation system for workspaces

## Audit

AuditLog exists for actor/action/entity tracking

Status: SECURITY MODEL DOCUMENTED
