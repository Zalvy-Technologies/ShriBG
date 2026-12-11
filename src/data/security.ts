/**
 * SHRIBHUTI GROUP security controls — the single source for every security
 * statement on the marketing surface.
 *
 * Qualification rule (the same discipline `proof.ts` applies to numbers and
 * logos): a control may appear here only when it is implemented in this
 * repository and each claim can be traced to the file that implements it.
 * `evidence` records that trace and is asserted to exist by
 * `src/__tests__/unit/security-claims.test.ts`, so a refactor that deletes a
 * control fails the suite instead of quietly leaving a false claim on the
 * homepage.
 *
 * Nothing here is aspirational. There is no "enterprise-grade" without a
 * file behind it, and no claim that depends on infrastructure this codebase
 * does not control.
 */

export interface SecurityControl {
  /** Short, structural heading — what the control does, not how it feels. */
  title: string;
  /** One or two sentences a security reviewer can verify against the repo. */
  body: string;
  /** Repo-relative files that implement the control. Never rendered. */
  evidence: string[];
}

/** The controls this site actually ships with, each traceable to code. */
export const SECURITY_CONTROLS: SecurityControl[] = [
  {
    title: "Content Security Policy, per response",
    body: "Every response carries a policy built with a fresh cryptographic nonce, so a script runs only when the server tagged it. Framing by third-party sites is denied outright.",
    evidence: ["src/proxy.ts"],
  },
  {
    title: "CSRF verification on every mutation",
    body: "POST, PUT, PATCH, and DELETE requests must echo a double-submit token. A mismatch is rejected with 403 before any handler runs, and cookies are SameSite=Strict.",
    evidence: ["src/proxy.ts", "src/lib/security/csrf.ts"],
  },
  {
    title: "Rate limiting on API traffic",
    body: "API routes are limited per client at 100 requests a minute. Over-limit traffic receives 429 with standard retry headers instead of reaching a handler.",
    evidence: ["src/proxy.ts", "src/lib/security/rate-limit.ts"],
  },
  {
    title: "Hardened response headers",
    body: "Clickjacking denied, MIME sniffing disabled, a strict referrer policy, camera, microphone, and geolocation disabled for this origin — and HTTPS forced with HSTS preload in production.",
    evidence: ["src/proxy.ts"],
  },
  {
    title: "Role-based administration",
    body: "The admin surface resolves access from the session's role, and every admin route is excluded from search indexes at the layout level.",
    evidence: ["src/lib/security/auth.ts", "src/app/admin/layout.tsx"],
  },
  {
    title: "First-party, cookieless measurement",
    body: "Pageviews and Web Vitals are ingested server-side. No cookies and no identifiers are set or stored, client addresses are used for rate limiting only, and paths are stripped of query and hash before they are written.",
    evidence: ["src/app/api/analytics/route.ts", "src/app/api/vitals/route.ts"],
  },
];
