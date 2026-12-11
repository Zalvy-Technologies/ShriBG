import { NextResponse } from "next/server";

import { recordAnalyticsEvent } from "@/lib/analytics";

/**
 * POST /api/vitals — Web Vitals telemetry endpoint.
 *
 * Receives Core Web Vitals metrics (CLS, FCP, FID, INP, LCP, TTFB) from the
 * client-side `sendVitalMetric()` reporter and persists them through the
 * first-party measurement pipe (`analytics_events`, type `web_vital`) — the
 * same store the pageview/event endpoint writes to, so CWV and conversion
 * data are queryable together.
 *
 * Design decisions:
 *  - Accepts only POST with JSON body (CSRF enforced by the proxy).
 *  - Returns 204 No Content on success (minimal response for fire-and-forget).
 *  - No auth required — telemetry is anonymous, server-side filtering by origin.
 *  - Validates metric shape to prevent abuse.
 *  - Storage failures never fail the request — `recordAnalyticsEvent` logs a
 *    structured fallback line instead.
 */
export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body: unknown = await request.json();

    // Validate metric shape.
    if (
      !body ||
      typeof body !== "object" ||
      !("name" in body) ||
      !("value" in body) ||
      !("id" in body)
    ) {
      return NextResponse.json({ error: "Invalid metric shape" }, { status: 400 });
    }

    const metric = body as {
      id: string;
      name: string;
      value: number;
      rating: string;
      delta: number;
      page: string;
      ts: number;
    };

    await recordAnalyticsEvent({
      type: "web_vital",
      path: metric.page,
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
    });

    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "Failed to process metric" }, { status: 400 });
  }
}
