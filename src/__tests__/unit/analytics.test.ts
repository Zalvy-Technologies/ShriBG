import { describe, expect, it } from "vitest";

import { sanitizeAnalyticsPath } from "@/lib/analytics";

describe("sanitizeAnalyticsPath — the PII boundary of the measurement pipe", () => {
  it("strips query strings", () => {
    expect(sanitizeAnalyticsPath("/about?email=secret@example.com")).toBe("/about");
  });

  it("strips fragments", () => {
    expect(sanitizeAnalyticsPath("/technology#engagement")).toBe("/technology");
  });

  it("strips both, in either order", () => {
    expect(sanitizeAnalyticsPath("/contact?reason=education#form")).toBe("/contact");
  });

  it("forces a leading slash", () => {
    expect(sanitizeAnalyticsPath("insights/capability-compounds")).toBe(
      "/insights/capability-compounds",
    );
  });

  it("clamps to the column length", () => {
    const long = `/${"a".repeat(500)}`;
    expect(sanitizeAnalyticsPath(long)).toHaveLength(300);
  });

  it("never returns an empty path", () => {
    expect(sanitizeAnalyticsPath("")).toBe("/");
    expect(sanitizeAnalyticsPath("?tracking=only")).toBe("/");
    expect(sanitizeAnalyticsPath("#only")).toBe("/");
  });
});
