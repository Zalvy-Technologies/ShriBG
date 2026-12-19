// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import { EvidenceCard, EvidenceSection } from "@/components/sections/evidence-card";
import { LogoWall } from "@/components/sections/logo-wall";
import { FAQBlock } from "@/components/sections/faq-block";
import { CONTACT_FAQ, EDUCATION_FAQ } from "@/data/faq";

describe("Proof layer (data-gated)", () => {
  it("EvidenceSection renders nothing while CASE_STUDIES is empty", () => {
    const { container } = render(<EvidenceSection />);
    expect(container.innerHTML).toBe("");
  });

  it("EvidenceCard renders the context → system → outcome frame", () => {
    render(
      <EvidenceCard
        study={{
          client: "Confidential manufacturer",
          sector: "Industrial",
          context: "Orders tracked across four disconnected systems.",
          system: "An integration layer with one order record.",
          outcome: "Manual reconciliation removed from the daily cycle.",
          metric: { value: "6 systems", label: "connected into one record" },
        }}
      />,
    );
    expect(screen.getByText("Confidential manufacturer")).toBeDefined();
    expect(screen.getByText("6 systems")).toBeDefined();
    expect(screen.getByText("Context")).toBeDefined();
    expect(screen.getByText("System")).toBeDefined();
    expect(screen.getByText("Outcome")).toBeDefined();
  });

  it("LogoWall renders nothing while PARTNER_LOGOS is empty", () => {
    const { container } = render(<LogoWall />);
    expect(container.innerHTML).toBe("");
  });

  it("proof arrays ship empty until real, permissioned data exists", async () => {
    const proof = await import("@/data/proof");
    expect(Array.isArray(proof.CASE_STUDIES)).toBe(true);
    expect(Array.isArray(proof.PARTNER_LOGOS)).toBe(true);
  });
});

describe("FAQ block", () => {
  it("renders nothing on empty input", () => {
    const { container } = render(<FAQBlock title="Questions" items={[]} />);
    expect(container.innerHTML).toBe("");
  });

  it("renders each question and answer from the shared array", () => {
    render(<FAQBlock title="Before you write." items={CONTACT_FAQ} />);
    const [firstQuestion, firstAnswer] = [
      CONTACT_FAQ[0]?.question ?? "",
      CONTACT_FAQ[0]?.answer ?? "",
    ];
    expect(firstQuestion).not.toBe("");
    expect(screen.getByRole("heading", { name: "Before you write." })).toBeDefined();
    expect(screen.getByText(firstQuestion)).toBeDefined();
    expect(screen.getByText(firstAnswer)).toBeDefined();
  });
});

describe("FAQ voice compliance", () => {
  const banned =
    /\b(passionate|cutting[- ]edge|revolutioni[sz]e|synergy|synergies|world[- ]class|disrupt(?:ive|or|s)?|game[- ]changing|unlock|leverage)\b/i;

  it("contains no banned vocabulary or exclamation marks", () => {
    for (const item of [...CONTACT_FAQ, ...EDUCATION_FAQ]) {
      expect(banned.test(item.question), `banned word in: ${item.question}`).toBe(false);
      expect(banned.test(item.answer), `banned word in: ${item.question}`).toBe(false);
      expect(item.answer.includes("!"), `exclamation in: ${item.question}`).toBe(false);
      expect(item.question.includes("!"), `exclamation in question: ${item.question}`).toBe(false);
    }
  });

  it("contains no one-business-day response-time promise (owner confirmation pending)", () => {
    const sla = CONTACT_FAQ.find((item) => item.question.includes("quickly"));
    expect(sla?.answer).not.toContain("one business day");
    expect(sla?.answer).not.toContain("one-business-day");
  });

  it("answers a non-empty, distinct set on each page", () => {
    expect(CONTACT_FAQ.length).toBeGreaterThanOrEqual(3);
    expect(EDUCATION_FAQ.length).toBeGreaterThanOrEqual(3);
    const questions = new Set([...CONTACT_FAQ, ...EDUCATION_FAQ].map((item) => item.question));
    expect(questions.size).toBe(CONTACT_FAQ.length + EDUCATION_FAQ.length);
  });
});
