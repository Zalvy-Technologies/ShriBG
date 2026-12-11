# Contributing to SHRIBHUTI GROUP

This repository holds the SHRIBHUTI GROUP corporate site — institutional pages for the
group and its four divisions, enterprise lead intake, and AI-assisted career workflows.

The brand guidance is in [`docs/SHRIBHUTI_BRAND_BIBLE.md`](docs/SHRIBHUTI_BRAND_BIBLE.md).
The documentation index is [`docs/INDEX.md`](docs/INDEX.md).

## Prerequisites

Node >= 20.11.0, npm 11.x. A local Postgres is optional — without it the analytics pipe
logs `[ANALYTICS_FALLBACK]` and carries on.

## Install

```bash
cp .env.example .env
npm ci
```

## Develop

```bash
npm run dev
```

## Gates — all four must pass before a change merges

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # ESLint 9, --max-warnings=0
npm test            # Vitest — includes the axe-core accessibility suite
npm run build       # prisma generate && next build --webpack
```

The same four gates run in CI (`.github/workflows/ci.yml`) on every push and pull
request. `npm run test:e2e` (Playwright) exists but is **not** a release gate, and its
visual snapshots are stale.

## Architecture rules

- Server Components by default; Client Components only where interactivity requires them.
- Design tokens, never hardcoded values — colours, type, radius, and motion come from
  `src/styles/tokens.css`.
- Accessibility first: keyboard paths, visible focus, and `prefers-reduced-motion` parity
  on anything touched.
- No secrets, no invented proof. Proof arrays (`src/data/proof.ts`) stay empty until real,
  permissioned evidence exists — see [`docs/PROOF_COLLECTION_SYSTEM.md`](docs/PROOF_COLLECTION_SYSTEM.md).
- No banned marketing vocabulary, no exclamation marks, no emoji in visitor-facing copy.
- Security claims must trace to a file that implements them.

## PR process

- Run the four gates.
- Update the relevant document in `docs/` when behaviour, configuration, or the
  environment contract changes.
- No breaking changes without review.
- Leave commits to the maintainer unless asked otherwise.
