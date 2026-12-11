import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { TESTIMONIALS } from "@/data/proof";
import { SECURITY_CONTROLS } from "@/data/security";
import { Testimonials } from "@/components/sections/testimonials";

/**
 * Marketing-claim integrity.
 *
 * Two invariants the homepage depends on:
 *  1. Every security claim points at a file that exists, so a refactor
 *     cannot delete a control while leaving its claim on the page.
 *  2. The testimonial band stays invisible until real, named quotations
 *     exist — the no-invented-proof rule from `src/data/proof.ts`.
 */

const repoRoot = fileURLToPath(new URL("../../../", import.meta.url));

describe("security claims", () => {
  it("states structural controls with evidence for each", () => {
    expect(SECURITY_CONTROLS.length).toBeGreaterThanOrEqual(6);
    for (const control of SECURITY_CONTROLS) {
      expect(control.title.trim().length).toBeGreaterThan(0);
      expect(control.body.trim().length).toBeGreaterThan(40);
      expect(control.evidence.length).toBeGreaterThan(0);
      // Copy rules: no exclamation marks, no banned hype words.
      expect(control.body).not.toMatch(/!/);
      expect(`${control.title} ${control.body}`).not.toMatch(
        /passionate|cutting-edge|revolutioni[sz]e|synergy|world-class|disrupt/i,
      );
    }
  });

  it("every evidence file exists in the repository", () => {
    const files = SECURITY_CONTROLS.flatMap((control) =>
      control.evidence.map((file) => ({ file, title: control.title })),
    );
    expect(files.length).toBeGreaterThanOrEqual(8);
    for (const { file, title } of files) {
      expect(existsSync(join(repoRoot, file)), `${title} → ${file}`).toBe(true);
    }
  });
});

describe("testimonial gate", () => {
  it("keeps the array empty until real quotations exist", () => {
    expect(TESTIMONIALS).toHaveLength(0);
  });

  it("renders nothing while the array is empty", () => {
    expect(Testimonials()).toBeNull();
  });
});
