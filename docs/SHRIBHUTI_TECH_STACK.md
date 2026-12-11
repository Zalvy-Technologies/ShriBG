# SHRIBHUTI GROUP — Technical Stack

**Status:** current — written Phase 10 (V10) per audit decision §6.4 ("harden + document
the actual stack; no dependency downgrade"). Versions below are the ones the repository
actually resolves (`package.json`), recorded so the brief's "upgrade to Next.js 15" line
can be checked against reality: the repo runs **Next 16.2.10**, ahead of it, and nothing
was downgraded to match.

---

## 1. Runtime and platform

| Layer | Choice | Notes |
|---|---|---|
| Node | `>=20.11.0` (CI runs 22) | `engines` field in `package.json` |
| Package manager | npm 11.16.0 (`packageManager`) | `npm ci` in CI |
| Framework | **Next.js 16.2.10**, App Router | `next build --webpack` |
| UI runtime | **React 19.2.7** / react-dom 19.2.7 | strict mode on |
| Language | **TypeScript 5.9.3** (`strict`) | `tsc --noEmit` gate |
| Output | `standalone` (self-contained server) | disabled on Vercel; Docker image serves it |
| Deploy targets | Docker (`docker-compose.yml`) or Vercel (`VERCEL` env) | local standalone build is source of truth (§6.6) |

## 2. Rendering and styling

| Layer | Choice | Notes |
|---|---|---|
| Styling | **Tailwind CSS 4.3.3** + `@tailwindcss/postcss` | utility layer over the token system |
| Design tokens | `src/styles/tokens.css` (`@theme`) | colour, type, radius, motion, z-index scales |
| Typography | `next/font` **Inter** (self-hosted, latin) + Instrument Serif editorial accent | zero third-party font requests |
| Motion | **motion 12.42.2** (`motion/react`) | `prefers-reduced-motion` parity in CSS and JS |
| Icons | **lucide-react 1.25.0** | tree-shaken via `optimizePackageImports` |
| Component primitives | **Radix UI** (accordion, dialog, label, slot, switch, tabs, tooltip, visually-hidden) | focus/keyboard behaviour for dialogs, tabs, tooltips |
| Utilities | `clsx`, `tailwind-merge` (`cn()`), `class-variance-authority` | button/variant system |

## 3. Data and services

| Layer | Choice | Notes |
|---|---|---|
| Database | **PostgreSQL** via **Prisma 7** + `@prisma/adapter-pg` | schema in `prisma/schema.prisma`; deploy needs `npx prisma db push` |
| Validation | **Zod 4** | API request/response and AI tool schemas |
| Client state | **zustand 5.0.14** | AI chat store only |
| Email | **Resend 6** (`src/lib/email/client.ts`) | table-based templates in `src/lib/email/templates.ts` |
| Credentials PDF | **pdf-lib** + **qrcode** | `src/lib/certificates/generator.ts` |
| Analytics | **web-vitals 4** (lazy-loaded) → `/api/vitals`, `/api/analytics` | `analytics_events` table; degrades to log fallback without a DB |
| AI | repository AI routes with Zod-validated tool schemas | `src/lib/ai/` |

## 4. Quality gates (all run in CI)

| Gate | Command | Enforcement |
|---|---|---|
| Types | `npm run typecheck` | `tsc --noEmit`; **`next build` also fails on type errors since Phase 10** (`ignoreBuildErrors: false`) |
| Lint | `npm run lint` | ESLint 9 flat config, `--max-warnings=0` |
| Unit/integration tests | `npm test` | **Vitest 4** + Testing Library + jsdom; includes the **axe-core a11y suite** (G13) |
| Build | `npm run build` | `prisma generate && next build --webpack` |
| CI | `.github/workflows/ci.yml` | all four gates, every push/PR (G8) |

Supporting workflows (not release gates):

- `lighthouse.yml` — Lighthouse CI against `lighthouserc.json`; budgets and category
  scores assert at **error** level since Phase 10 (G9), audited routes refreshed.
- `visual-regression.yml` — Playwright screenshots; snapshots are stale since Phase 2
  (documented; `test:e2e` is not a gate).
- `load-test.yml` — k6-style load profile.

Tooling versions: ESLint 9.39.5 + `eslint-config-next` 16.2.10 + typescript-eslint,
Prettier 3.9.5 (+ Tailwind plugin), Playwright 1.61.1, **axe-core 4.14.1**.

## 5. Security posture (implemented, file-traced)

- Security headers, per-request **CSP nonces, CSRF tokens, rate limiting** —
  `src/proxy.ts` and `next.config.ts`.
- Every marketing security claim traces to an implementing file
  (`src/data/security.ts`, asserted by `security-claims.test.ts`).
- No production source maps; `poweredByHeader: false`; image CSP sandbox.

## 6. Declared but unused (honest inventory)

`three`, `@react-three/fiber`, `@react-three/drei` are declared dependencies with **zero
imports in `src/`** — nothing 3D ships and nothing bundles them. They are recorded here
rather than removed because §6.4 authorises hardening and documentation, not dependency
churn; a future pass can prune them (and `npm audit` runs on demand via `npm run audit`).

## 7. Known environment notes

- Local Postgres is often down → `[ANALYTICS_FALLBACK]` log lines are expected, not a
  defect.
- `npm run start` does not work with `output: "standalone"`; run the built server with
  `node .next/standalone/server.js` — **after copying both `.next/static` and `public/`
  into the standalone output.** Next does not copy either: the `Dockerfile` does it
  explicitly (`public` → `/app/public`, `.next/static` → `/app/.next/static`), and a
  hand-rolled deployment must do the same. Copying only `.next/static` serves a site
  whose assets 404 — including `/scripts/theme-init.js`, the pre-hydration theme
  resolver. This was found by the Phase 13 browser sweep; see
  `docs/V10_PHASE13_QA_SWEEP.md` §3.
- No deployed URL yet (§6.6) — all runtime verification runs against that local build.
