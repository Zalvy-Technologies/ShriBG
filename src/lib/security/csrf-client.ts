/**
 * SHRIBHUTI GROUP — client half of the double-submit CSRF pattern.
 *
 * The proxy (`src/proxy.ts`) issues the `shribhuti-csrf-token` cookie on safe
 * requests and rejects any POST without a matching `x-csrf-token` header.
 * This module reads the cookie and echoes it — the "double submit" the
 * server-side `csrf.ts` documents. Server-safe: `document` guards make every
 * export return neutral values outside the browser, so shared libraries
 * (e.g. `performance.ts`) can import it unconditionally.
 *
 * @module lib/security/csrf-client
 */

import { CSRF_COOKIE_NAME, CSRF_HEADER_NAME } from "@/lib/security/csrf";

/**
 * Reads the CSRF token from the JS-readable cookie.
 * Returns `null` outside the browser or when the cookie is absent/short.
 */
export function readCsrfToken(): string | null {
  if (typeof document === "undefined") return null;

  const prefix = `${CSRF_COOKIE_NAME}=`;
  const entry = document.cookie.split("; ").find((cookie) => cookie.startsWith(prefix));
  if (!entry) return null;

  const value = decodeURIComponent(entry.slice(prefix.length));
  // Mirrors the server-side minimum length check in `verifyCsrfToken`.
  return value.length >= 16 ? value : null;
}

/** Returns `{ "x-csrf-token": "<token>" }`, or `{}` when no token exists. */
export function csrfHeaders(): Record<string, string> {
  const token = readCsrfToken();
  return token ? { [CSRF_HEADER_NAME]: token } : {};
}
