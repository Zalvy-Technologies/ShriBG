import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/page-metadata";
import { faqSchema, serviceSchema } from "@/lib/json-ld";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumb, PageHero } from "@/components/layout/page-primitives";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { FAQBlock } from "@/components/sections/faq-block";
import { DivisionLinks } from "@/components/sections/division-links";
import type { FaqItem } from "@/data/faq";
import { ArrowRight } from "lucide-react";

const aiConsultingMeta = buildPageMetadata({
  title:
    "AI Consulting and Workflow Automation | Shribhuti Technologies",
  description:
    "Find where AI helps your business, then automate workflows and integrate AI into your existing systems. Assessment, pilot, integration, and handover.",
  path: "/technology/ai-consulting",
});

export const metadata: Metadata = {
  ...aiConsultingMeta,
  title: { absolute: aiConsultingMeta.title as string },
};

/** Service node for the entry service — provider is the group Organization. */
const aiConsultingServiceJsonLd = serviceSchema({
  slug: "ai-consulting",
  name: "AI Consulting",
  description:
    "Find where AI helps your business, then automate workflows and integrate AI into your existing systems. Assessment, pilot, integration, and handover.",
  serviceType: "AI consulting",
  path: "/technology/ai-consulting",
});

/** The visible FAQ below and its schema are fed by one array. */
const AI_CONSULTING_FAQ: FaqItem[] = [
  {
    question: "What is AI consulting?",
    answer:
      "We help you decide where AI fits in your business, then design, pilot, and integrate it into your existing workflows.",
  },
  {
    question: "Do I need a technical team?",
    answer:
      "No. We work with your operations and whoever manages your tools.",
  },
  {
    question: "Will AI replace my staff?",
    answer:
      "We design for removing repetitive work and keeping people in control, with human oversight built in.",
  },
  {
    question: "How do we start?",
    answer: "Book a consultation. We scope one workflow first.",
  },
  {
    question: "What does it cost and how long does it take?",
    answer:
      "Engagements are scoped after a discovery conversation, so cost and timeline are agreed then.",
  },
];

const aiConsultingFaqJsonLd = faqSchema(AI_CONSULTING_FAQ);

const WHAT_WE_DO = [
  {
    index: "01",
    title: "AI Readiness Assessment",
    body:
      "A structured review of your workflows, data, and tools to find where AI will genuinely help, and where it will not.",
  },
  {
    index: "02",
    title: "Workflow Automation Audit",
    body:
      "We map manual, repetitive processes end to end and rank them by effort saved and risk.",
  },
  {
    index: "03",
    title: "AI Integration",
    body:
      "Connect AI to the systems you already run, such as CRM, ERP, email, messaging, spreadsheets, and internal tools, without a rip and replace.",
  },
  {
    index: "04",
    title: "Pilot Build",
    body:
      "A scoped, measurable pilot under production-like conditions before any larger commitment.",
  },
  {
    index: "05",
    title: "Handover and Enablement",
    body:
      "Documentation, controls, and training so your team can operate what we build.",
  },
];

const ENGAGEMENT_STEPS = [
  {
    index: "01",
    title: "Discover",
    body: "Understand your workflows, constraints, data, and goals.",
  },
  {
    index: "02",
    title: "Design",
    body:
      "A written roadmap with use cases, risks, and success measures.",
  },
  {
    index: "03",
    title: "Pilot",
    body: "Build and test one narrow slice with real data and human review.",
  },
  {
    index: "04",
    title: "Integrate and hand over",
    body: "Roll out in phases, document it, and train your team.",
  },
];

const ILLUSTRATIVE_EXAMPLES = [
  "Document intake and data extraction",
  "Customer support triage and drafting",
  "Reporting and spreadsheet automation",
  "Lead qualification and follow-up",
  "Internal knowledge search",
];

const PRINCIPLES = [
  {
    index: "01",
    title: "Human in the loop",
    body: "People stay in control of decisions that matter.",
  },
  {
    index: "02",
    title: "Your data, handled deliberately",
    body:
      "Data handling, access, and retention are agreed before any work begins.",
  },
  {
    index: "03",
    title: "Measured, not magical",
    body:
      "We define success measures up front and say plainly when AI is not the right tool.",
  },
];

export default function AiConsultingPage() {
  return (
    <>
      <JsonLd id="jsonld-ai-consulting-service" data={aiConsultingServiceJsonLd} />
      <JsonLd id="jsonld-ai-consulting-faq" data={aiConsultingFaqJsonLd} />

      <Container>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Technology", href: "/technology" },
            { label: "AI Consulting", href: "/technology/ai-consulting", current: true },
          ]}
        />
      </Container>

      <PageHero
        eyebrow="AI Consulting"
        title="AI that fits how your business already works."
        description="We map your workflows, find where AI genuinely helps, then build and integrate it into the systems you already use, with clear controls and human oversight."
        actions={
          <>
            <Button
              asChild
              variant="primary"
              size="lg"
              className="group h-12 min-w-[13.5rem] rounded-xl"
            >
              <Link href="/contact?intent=ai-consulting">
                Book an AI consultation
              </Link>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="h-12 min-w-[13.5rem] rounded-xl"
            >
              <Link href="/technology#how-we-deliver">
                See how we deliver
              </Link>
            </Button>
          </>
        }
      />

      {/* ─── What we do ─── */}
      <Section
        id="what-we-do"
        eyebrow="What we do"
        title="What we do."
        description="Five numbered capabilities, each an honest entry point into an AI engagement."
        rhythm="default"
      >
        <ul
          className="border-border bg-border grid list-none grid-cols-1 gap-px overflow-hidden rounded-2xl border p-0 md:grid-cols-2 lg:grid-cols-3"
        >
          {WHAT_WE_DO.map((item, i) => (
            <li key={item.title} className="bg-surface">
              <Reveal key={item.index} as="div" delay={i * 70} animation="fade">
                <div
                  className="group hover:bg-surface-overlay relative flex h-full flex-col gap-4 p-6 transition-colors duration-300 motion-reduce:transition-none md:p-7"
                >
                  <span className="flex items-center justify-between">
                    <span className="t-num-tabular font-mono text-xs tracking-[0.2em] text-[rgb(var(--token-iris))]">
                      {item.index}
                    </span>
                    <span
                      aria-hidden
                      className="h-px w-8 bg-[var(--token-champagne-rule)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </span>
                  <h3 className="text-foreground text-lg font-medium tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="t-body-sm t-muted leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* ─── How an engagement works ─── */}
      <Section
        id="how-an-engagement-works"
        eyebrow="How an engagement works"
        title="How an engagement works."
        description="Four steps, the same standard stepper the group uses on every engagement."
        rhythm="default"
      >
        <ol className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3">
          {ENGAGEMENT_STEPS.map((step, i) => (
            <Reveal key={step.index} as="li" delay={i * 90} animation="rise">
              <div className="atelier-panel flex h-full flex-col gap-4 overflow-hidden rounded-2xl border p-7">
                <div className="flex items-center justify-between">
                  <span className="t-num-tabular font-mono text-xs tracking-[0.2em] text-[rgb(var(--token-iris))]">
                    {step.index}
                  </span>
                  <span
                    aria-hidden
                    className="h-px w-8 bg-[rgb(var(--token-iris)/0.35)]"
                  />
                </div>
                <h3 className="text-foreground text-xl font-medium tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* ─── Where AI often helps ─── */}
      <Section
        id="where-ai-helps"
        eyebrow="Where AI often helps"
        title="Where AI often helps."
        description="Illustrative examples. Not client case studies."
        rhythm="default"
      >
        <ul className="border-border bg-border grid list-none grid-cols-1 gap-px overflow-hidden rounded-2xl border p-0 md:grid-cols-2 lg:grid-cols-3">
          {ILLUSTRATIVE_EXAMPLES.map((item, i) => (
            <li key={item} className="bg-surface">
              <Reveal key={item} as="div" delay={i * 60} animation="fade">
                <div className="flex h-full flex-col gap-4 p-6 md:p-7">
                  <p className="t-body-sm t-muted leading-relaxed">{item}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* ─── Our principles ─── */}
      <Section
        id="principles"
        eyebrow="Our principles"
        title="Our principles."
        rhythm="default"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRINCIPLES.map((principle, i) => (
            <Reveal key={principle.index} delay={i * 90} animation="rise">
              <div className="atelier-panel flex h-full flex-col gap-4 overflow-hidden rounded-2xl border p-7 md:p-8">
                <span className="t-num-tabular font-mono text-xs tracking-[0.2em] text-[rgb(var(--token-iris))]">
                  {principle.index}
                </span>
                <h3 className="text-foreground text-xl font-medium tracking-[-0.02em]">
                  {principle.title}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{principle.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ─── FAQ ─── */}
      <FAQBlock
        id="questions"
        title="Frequently asked questions"
        description="Answered the way the engagement runs: directly, and without invented numbers."
        items={AI_CONSULTING_FAQ}
      />

      {/* ─── Closing CTA band ─── */}
      <Section
        id="get-started"
        eyebrow="Ready to look at a workflow?"
        title="Tell us the workflow. We will tell you honestly whether AI helps."
        rhythm="default"
        surface="panel"
      >
        <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:justify-between">
          <p className="t-body t-muted max-w-[34rem] text-center md:text-left">
            One discovery conversation, one scoped workflow. No obligation.
          </p>
          <Button
            asChild
            variant="primary"
            size="lg"
            className="group h-12 min-w-[13.5rem] rounded-xl"
          >
            <Link href="/contact?intent=ai-consulting">
              Book an AI consultation
              <Icon
                icon={ArrowRight}
                size="xs"
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </Button>
        </div>
      </Section>

      <DivisionLinks current="technology" />
    </>
  );
}
