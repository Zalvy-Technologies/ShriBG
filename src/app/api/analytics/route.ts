import { type NextRequest, NextResponse } from "next/server";

import { checkRateLimit } from "@/lib/security/rate-limit";
import { recordAnalyticsEvent } from "@/lib/analytics";

export const runtime = "nodejs";

/**
 * POST /api/analytics — first-party, cookieless event ingestion.
 *
 * Accepts the two event shapes the client reporter emits:
 *   { "type": "pageview", "path": "/technology" }
 *   { "type": "event",    "path": "/contact", "label": "contact_start" }
 *
 * Design decisions:
 *  - CSRF: the proxy already rejects any POST without the double-submit
 *    `x-csrf-token` header — this route does not re-check (the route stores
 *    nothing an attacker could leverage beyond a rate-limited counter).
 *  - Rate limited per IP (60/min) on top of the proxy's global /api/ ceiling;
 *    a limited beacon answers 429 and the client drops it silently.
 *  - Always 204 on a valid payload — storage failures are logged server-side
 *    by `recordAnalyticsEvent`, never surfaced to the beacon.
 *  - No PII stored: the path is sanitized (query/hash stripped) before write.
 */
const EVENT_TYPES = new Set(["pageview", "event"]);

export async function POST(request: NextRequest): Promise<NextResponse> {
  const clientIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "127.0.0.1";

  const rateLimit = await checkRateLimit(`analytics:${clientIp}`, {
    windowMs: 60 * 1000,
    maxRequests: 60,
  });
  if (rateLimit.limited) {
    return new NextResponse(null, { status: 429, headers: rateLimit.headers });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  const { type, path, label } = body as { type?: unknown; path?: unknown; label?: unknown };

  if (typeof type !== "string" || !EVENT_TYPES.has(type)) {
    return NextResponse.json({ error: "Invalid event type." }, { status: 400 });
  }
  if (typeof path !== "string" || path.length === 0 || path.length > 1000) {
    return NextResponse.json({ error: "Invalid path." }, { status: 400 });
  }
  if (label !== undefined && (typeof label !== "string" || label.length > 100)) {
    return NextResponse.json({ error: "Invalid label." }, { status: 400 });
  }

  await recordAnalyticsEvent({
    type: type as "pageview" | "event",
    path,
    name: label,
  });

  return new NextResponse(null, { status: 204, headers: rateLimit.headers });
}
