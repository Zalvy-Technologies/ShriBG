/**
 * SHRIBHUTI — Google Sheets webhook integration.
 *
 * Appends Contact inquiries (`/api/leads`) and Internship applications
 * (`/api/applications`) to a Google Sheet via a deployed Google Apps Script
 * Web App URL (`GOOGLE_SHEETS_WEBHOOK_URL`). No domain verification or
 * Google Cloud service-account keys required.
 */

export type SheetSubmissionPayload =
  | {
      type: "lead";
      timestamp: string;
      intent: string;
      name: string;
      email: string;
      organization: string;
      message: string;
    }
  | {
      type: "application";
      timestamp: string;
      interest: string;
      name: string;
      email: string;
      organization: string;
      message: string;
    };

/**
 * Neutralize spreadsheet formula injection (`=`, `+`, `-`, `@`, tab, CR)
 * before sending user-supplied text to Google Sheets.
 */
function sanitizeCell(value: string): string {
  const trimmed = value.trim();
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return `'${trimmed}`;
  }
  return trimmed;
}

export async function appendToGoogleSheet(
  payload: SheetSubmissionPayload,
): Promise<{ success: boolean; error?: string }> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return { success: false, error: "GOOGLE_SHEETS_WEBHOOK_URL not configured" };
  }

  if (!webhookUrl.startsWith("https://")) {
    console.warn("[GoogleSheets] Webhook URL must use https://");
    return { success: false, error: "Invalid webhook URL protocol" };
  }

  const body =
    payload.type === "lead"
      ? {
          type: "lead",
          timestamp: payload.timestamp,
          category: sanitizeCell(payload.intent),
          name: sanitizeCell(payload.name),
          email: sanitizeCell(payload.email),
          organization: sanitizeCell(payload.organization),
          message: sanitizeCell(payload.message),
        }
      : {
          type: "application",
          timestamp: payload.timestamp,
          category: sanitizeCell(payload.interest),
          name: sanitizeCell(payload.name),
          email: sanitizeCell(payload.email),
          organization: sanitizeCell(payload.organization),
          message: sanitizeCell(payload.message),
        };

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error("[GoogleSheets] Webhook responded with status:", response.status);
      return { success: false, error: `HTTP ${String(response.status)}` };
    }

    return { success: true };
  } catch (err) {
    console.error("[GoogleSheets] Failed to append row:", err);
    return { success: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}
