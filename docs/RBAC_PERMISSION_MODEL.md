> **Historical document (pre-V10 snapshot, 2026-09-15).** Describes the product as it
> stood before the V10 programme; verify every claim against the code before relying on it.
> Current canon: `docs/INDEX.md`; programme record: `docs/V10_PHASE1_WEBSITE_AUDIT.md` and
> the `V10_PHASE*` files.

# RBAC PERMISSION MODEL

Date: 2026-09-15

## Current Roles

UserRole: USER, COMPANY_MEMBER, ADMIN
CompanyMemberRole: OWNER, RECRUITER, MEMBER
AdminRole: SUPER_ADMIN, MODERATOR, CONTENT_EDITOR, SUPPORT_AGENT

## Permissions

Authorization enforced server-side
No granular permission system detected
Roles used for broad access control

## Recommendations

Keep role model minimal
Avoid permission explosion
Enforce authorization in server actions

Status: DOCUMENTED
