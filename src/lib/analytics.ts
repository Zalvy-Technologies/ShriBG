/**
 * SHRIBHUTI GROUP — first-party measurement pipe (server half).
 *
 * One writer for every analytics row: pageviews, named events (CTA clicks,
 * form starts), and Web Vitals all land in `analytics_events` through
 * `recordAnalyticsEvent`, so the endpoint contracts and the admin read
 * surface share a single shape.
 *
 * Privacy contract (why no consent banner is required):
 *  - No cookies, no IP addresses, no user agents, no referrers are stored.
 *  - Paths are stripped of query strings and fragments before insert —
 *    nothing that could carry personal data survives `sanitizeAnalyticsPath`.
 *  - Writes are fire-and-forget: a storage failure never propagates to the
 *    caller (the client always sees 204) and falls back to a structured
 *    `[ANALYTICS_FALLBACK]` log line so the measurement is not lost.
 *
 * @module lib/analytics
 */

import { prisma } from "@/lib/prisma";

export type AnalyticsEventType = "pageview" | "event" | "web_vital";

export interface AnalyticsInput {
  type: AnalyticsEventType;
  /** Raw path as seen by the client — sanitized before it is stored. */
  path: string;
  /** Event name (`mid_cta_primary`) or vital metric name (`LCP`). */
  name?: string;
  /** Vitals value only. */
  value?: number;
  /** Vitals rating only. */
  rating?: string;
}

const MAX_PATH = 300;
const MAX_NAME = 100;
const MAX_RATING = 20;

/**
 * Strips query strings and fragments, forces a leading slash, and clamps
 * length. `/about?email=x#top` → `/about`. Exported for unit tests — this
 * function is the entire PII boundary of the pipe.
 */
export function sanitizeAnalyticsPath(raw: string): string {
  const withoutFragment = raw.split("#")[0] ?? "";
  const withoutQuery = withoutFragment.split("?")[0] ?? "";
  const withSlash = withoutQuery.startsWith("/") ? withoutQuery : `/${withoutQuery}`;
  const trimmed = withSlash.slice(0, MAX_PATH);
  return trimmed.length > 0 ? trimmed : "/";
}

/**
 * Persists one analytics event. Never throws: telemetry must not break the
 * page, the endpoint, or the experiment — on storage failure the event is
 * emitted as a structured log line instead.
 */
export async function recordAnalyticsEvent(input: AnalyticsInput): Promise<void> {
  const event = {
    type: input.type,
    path: sanitizeAnalyticsPath(input.path),
    name: input.name ? input.name.slice(0, MAX_NAME) : null,
    value: typeof input.value === "number" && Number.isFinite(input.value) ? input.value : null,
    rating: input.rating ? input.rating.slice(0, MAX_RATING) : null,
  };

  try {
    await prisma.analyticsEvent.create({ data: event });
  } catch {
    // Storage is down (e.g. local build without Postgres) — keep the data
    // in the log stream so aggregation can still run server-side.
    console.info(`[ANALYTICS_FALLBACK] ${JSON.stringify(event)}`);
  }
}
