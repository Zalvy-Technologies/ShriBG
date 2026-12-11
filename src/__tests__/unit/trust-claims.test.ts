import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { completionEmailTemplate } from "@/lib/email/templates";

/**
 * Trust + identity integrity (Phase 5).
 *
 * Three invariants behind the /verify surface and every credential surface:
 *  1. One credential ID format — `SHR-YYYY-XXXX` — at every issuance site.
 *     The retired `ZLV-` / `ZAL-` prefixes must not creep back.
 *  2. No claim ships that no repository file can back. Immutability,
 *     blockchain, tamper-proofing, "cryptographically signed", and invented
 *     offer-rate statistics are all untraceable here, so they are banned from
 *     shipped copy outright.
 *  3. The verification demo never presents a match as an officially verified
 *     credential — sample data stays labelled as sample data.
 *
 * The scan skips `__tests__`, because this file has to name the patterns it
 * forbids in order to assert on them.
 */

const repoRoot = fileURLToPath(new URL("../../../", import.meta.url));
const srcRoot = join(repoRoot, "src");

const BANNED: { pattern: RegExp; reason: string }[] = [
  { pattern: /\bZLV-|\bZAL-/i, reason: "retired credential prefix" },
  { pattern: /immutable/i, reason: "no repository file makes records immutable" },
  { pattern: /\bblockchain\b/i, reason: "no chain exists in this repository" },
  { pattern: /tamper-proof/i, reason: "untraceable property" },
  { pattern: /cryptographically signed/i, reason: "no signing step exists" },
  { pattern: /OFFICIALLY VERIFIED/i, reason: "demo records are not issued credentials" },
  {
    pattern: /Over \d+%|\d+% of (Shribhuti|interns|participants|graduates)/i,
    reason: "invented statistic",
  },
];

function collectShippedCopy(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "__tests__") collectShippedCopy(full, out);
    } else if (/\.(?:ts|tsx|md|css)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

describe("credential identity", () => {
  it("uses the SHR- format at every issuance surface", () => {
    const surfaces = [
      "src/lib/email/templates.ts",
      "src/app/admin/certificates/page.tsx",
      "src/app/api/admin/certificates/[id]/route.ts",
      "src/components/admin/admin-header.tsx",
      "src/app/(marketing)/verify/verify-tool.tsx",
    ];
    for (const file of surfaces) {
      const content = readFileSync(join(repoRoot, file), "utf8");
      expect(content, `${file} must carry a SHR- credential ID`).toMatch(/SHR-\d{4}-[A-Z0-9]{4}/);
    }
  });

  it("keeps the format stable in the certificate PDF generator", () => {
    const generator = readFileSync(join(repoRoot, "src/lib/certificates/generator.ts"), "utf8");
    // The PDF prints the ID it is given and links it to /verify; it must not
    // hardcode a prefix of its own.
    expect(generator).toContain("/verify?id=${data.certificateNumber}");
    expect(generator).not.toMatch(/\bZLV-|\bZAL-/i);
  });
});

describe("claim integrity", () => {
  it("ships no untraceable trust claims or retired prefixes", () => {
    const files = collectShippedCopy(srcRoot);
    expect(files.length).toBeGreaterThan(50);

    const violations: string[] = [];
    for (const file of files) {
      const content = readFileSync(file, "utf8");
      for (const { pattern, reason } of BANNED) {
        if (pattern.test(content)) violations.push(`${file} → ${reason}`);
      }
    }
    expect(violations).toEqual([]);
  });
});

describe("credential email copy", () => {
  it("uses the SHR- format with clean voice", () => {
    const html = completionEmailTemplate({});
    // The doctype is markup, not copy — everything else is sent to a reader.
    const copy = html.replace(/<!DOCTYPE[^>]*>/i, "");

    expect(html).toContain("SHR-2026-XXXX");
    expect(copy).not.toMatch(/!/);
    // Explicit emoji ranges: the footer's © is a glyph, not marketing emoji.
    expect(copy).not.toMatch(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u);
    expect(copy).not.toMatch(/80%/);
    expect(copy.toLowerCase()).not.toContain("zlv-");
  });
});
