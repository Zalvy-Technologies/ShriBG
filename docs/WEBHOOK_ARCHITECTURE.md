> **Historical document (pre-V10 snapshot, 2026-09-15).** Describes the product as it
> stood before the V10 programme; verify every claim against the code before relying on it.
> Current canon: `docs/INDEX.md`; programme record: `docs/V10_PHASE1_WEBSITE_AUDIT.md` and
> the `V10_PHASE*` files.

# WEBHOOK ARCHITECTURE

Date: 2026-09-15

## Current State

No webhooks detected

## Proposed Design

Event-driven architecture with signing, retries, idempotency

Events: agent.run.completed, automation.completed, resource.created

Requirements:

- Cryptographic signatures
- Retry with backoff
- Delivery tracking
- Idempotency

Status: NOT IMPLEMENTED
