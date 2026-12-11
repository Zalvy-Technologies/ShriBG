// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { CertificateVerificationTool } from "@/app/(marketing)/verify/verify-tool";

/**
 * /verify lookup behaviour.
 *
 * The registry in this build holds sample records only, so the two properties
 * that matter are: a known ID resolves regardless of how it is typed, and an
 * unknown ID fails closed. The second case is a regression guard — a retired
 * fallback used to synthesise a "Verified Graduate Student" certificate for
 * any well-formed input.
 */

function submitLookup(container: HTMLElement, value: string): void {
  const input = container.querySelector("input");
  const form = container.querySelector("form");
  if (!input || !form) throw new Error("lookup form did not render");
  fireEvent.change(input, { target: { value } });
  fireEvent.submit(form);
}

describe("credential lookup", () => {
  it("resolves the sample ID case-insensitively", () => {
    const { container } = render(<CertificateVerificationTool />);
    submitLookup(container, "  shr-2026-x892  ");

    expect(screen.getByText("SAMPLE RECORD")).toBeTruthy();
    expect(screen.getByText("SHR-2026-X892")).toBeTruthy();
    // The demo is disclosed wherever a result is shown.
    expect(screen.getByText(/Sample record — not an issued credential/)).toBeTruthy();
  });

  it("fails closed for an unknown well-formed ID", () => {
    const { container } = render(<CertificateVerificationTool />);
    submitLookup(container, "SHR-9999-0001");

    expect(screen.getByText("Certificate Not Found")).toBeTruthy();
    expect(screen.queryByText("SAMPLE RECORD")).toBeNull();
  });

  it("never synthesises a recipient for an unmatched ID", () => {
    const { container } = render(<CertificateVerificationTool />);
    submitLookup(container, "ZAL-2026-8942");

    expect(screen.getByText("Certificate Not Found")).toBeTruthy();
    expect(screen.queryByText(/Verified Graduate Student/)).toBeNull();
  });
});
