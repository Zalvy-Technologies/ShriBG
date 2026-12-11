import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, Briefcase, Code2, Layers, LineChart, Rocket } from "lucide-react";

import { buildPageMetadata } from "@/lib/page-metadata";
import { faqSchema } from "@/lib/json-ld";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumb, PageHero } from "@/components/layout/page-primitives";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { DivisionLinks } from "@/components/sections/division-links";
import { GroupCta } from "@/components/sections/group-cta";
import { MidPageCta } from "@/components/sections/mid-page-cta";
import { FAQBlock } from "@/components/sections/faq-block";
import { SectionIndex } from "@/components/ui/section-index";
import { EDUCATION_FAQ } from "@/data/faq";

export const metadata: Metadata = buildPageMetadata({
  title: "Education",
  description:
    "Shribhuti Education is a talent development platform built on project-based learning, industry readiness, portfolio building, and verifiable credentials.",
  path: "/education",
});

/** The visible FAQ and its schema are fed by one array — they cannot drift. */
const educationFaqJsonLd = faqSchema(EDUCATION_FAQ);

const PILLARS = [
  {
    index: "01",
    title: "Project-Based Learning",
    body: "Real requirements, real deadlines, real code review. Participants learn by delivering, not by watching.",
    icon: Code2,
  },
  {
    index: "02",
    title: "Industry Readiness",
    body: "Design docs, pull requests, standups, and incident hygiene — the working rituals of professional engineering.",
    icon: Briefcase,
  },
  {
    index: "03",
    title: "Portfolio Building",
    body: "Every participant leaves with shipped work they can show, defend, and build a career on.",
    icon: Layers,
  },
  {
    index: "04",
    title: "Technical Growth",
    body: "Structured depth across software, data, and AI — mentored by engineers who ship production systems.",
    icon: LineChart,
  },
  {
    index: "05",
    title: "Career Advancement",
    body: "Interview preparation, referrals, and placement support grounded in demonstrated ability.",
    icon: Rocket,
  },
  {
    index: "06",
    title: "Verifiable Credentials",
    body: "Every completion issues a credential that anyone — an employer, a college, a recruiter — can verify.",
    icon: BadgeCheck,
    href: "/verify",
  },
];

const JOURNEY = [
  {
    index: "01",
    title: "Apply & screen",
    body: "Admission is by application and technical screening. Cohorts stay small enough for real review.",
  },
  {
    index: "02",
    title: "Build in teams",
    body: "Participants deliver project work the way product teams do — scoped, reviewed, and shipped.",
  },
  {
    index: "03",
    title: "Review & refine",
    body: "Work is critiqued by working engineers. Feedback loops are short, specific, and honest.",
  },
  {
    index: "04",
    title: "Launch",
    body: "A verified portfolio, a credential, and a career path — with support through the first offer.",
  },
];

const TRACKS = ["Software Engineering", "Data & AI", "Cloud & Infrastructure", "Product Design"];

/**
 * EDUCATION — the group's talent development platform.
 *
 * Framed as an institution, not a program sale: what the platform builds, how
 * the journey runs, and what participants leave with. Internship vocabulary is
 * deliberately absent — this is capability development with career outcomes.
 */
export default function EducationPage() {
  return (
    <>
      <JsonLd id="jsonld-education-faq" data={educationFaqJsonLd} />

      <Container>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Education", href: "/education", current: true },
          ]}
        />
      </Container>

      <PageHero
        eyebrow="Shribhuti Education"
        title={
          <>
            Industry-ready talent, built by{" "}
            <em className="font-serif text-[1.06em] font-normal italic">practice.</em>
          </>
        }
        description="The group's talent development platform. Participants work the way engineers actually work — on real systems, under review, with a portfolio at the end that proves it. Learning ends in shipped work."
        metrics={[
          { label: "Model", value: "Project-based" },
          { label: "Admission", value: "By screening" },
          { label: "Outcome", value: "Verified work" },
        ]}
      />

      <SectionIndex
        items={[
          { id: "pillars", label: "The Platform" },
          { id: "journey", label: "The Journey" },
          { id: "audience", label: "Who It's For" },
          { id: "faq", label: "Questions" },
        ]}
      />

      {/* ─── Pillars ─── */}
      <Section
        id="pillars"
        eyebrow="The Platform"
        title="What the platform develops."
        description="Six disciplines that turn potential into professional capability — and capability into a career."
        rhythm="default"
      >
        <ul className="border-border bg-border grid list-none grid-cols-1 gap-px overflow-hidden rounded-2xl border p-0 md:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar, i) => {
            const inner = (
              <>
                <span className="flex items-center justify-between">
                  <span className="t-num-tabular text-foreground-subtle font-mono text-[0.6875rem] tracking-[0.18em]">
                    {pillar.index}
                  </span>
                  <span className="bg-accent-subtle ring-accent/15 text-accent inline-flex size-9 items-center justify-center rounded-lg ring-1 ring-inset">
                    <Icon icon={pillar.icon} size="sm" aria-hidden />
                  </span>
                </span>
                <span className="text-foreground block text-[1.0625rem] font-medium tracking-[-0.01em]">
                  {pillar.title}
                </span>
                <span className="t-body-sm t-muted block leading-relaxed">{pillar.body}</span>
                {pillar.href ? (
                  <span className="text-foreground mt-auto inline-flex items-center gap-1.5 pt-1 text-[0.8125rem] font-medium">
                    Verify a credential
                    <Icon icon={ArrowRight} size="xs" aria-hidden />
                  </span>
                ) : null}
              </>
            );

            return (
              <Reveal
                key={pillar.title}
                as="li"
                delay={(i % 3) * 70}
                animation="fade"
                className="bg-surface"
              >
                {pillar.href ? (
                  <Link
                    href={pillar.href}
                    className="group hover:bg-surface-overlay flex h-full flex-col gap-3.5 p-6 transition-colors duration-300 md:p-7"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="flex h-full flex-col gap-3.5 p-6 md:p-7">{inner}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </Section>

      <MidPageCta
        title="See the whole journey first."
        description="Application, team builds, review, launch — what the program asks of participants, and what it hands back at the end."
        primaryLabel="Request the Curriculum"
        primaryHref="/contact?intent=education"
        secondaryLabel="See the Journey"
        secondaryHref="#journey"
      />

      {/* ─── Journey ─── */}
      <Section
        id="journey"
        eyebrow="The Journey"
        title="From application to career."
        description="A deliberate sequence with one measure of success: what participants can prove at the end."
        rhythm="default"
        surface="veil"
      >
        <ol className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((step, i) => (
            <Reveal key={step.index} as="li" delay={i * 80} animation="rise">
              <div className="border-border-strong flex h-full flex-col gap-3.5 border-t pt-6">
                <span className="t-num-tabular text-foreground-subtle font-mono text-[0.6875rem] tracking-[0.2em]">
                  {step.index}
                </span>
                <h3 className="text-foreground text-[1.125rem] font-medium tracking-[-0.015em]">
                  {step.title}
                </h3>
                <p className="t-body-sm t-muted leading-relaxed">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="border-border mt-12 flex flex-col gap-4 border-t pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="t-overline text-foreground-subtle mr-1">Tracks</span>
            {TRACKS.map((track) => (
              <span
                key={track}
                className="border-border text-foreground-muted t-caption rounded-pill border px-3 py-1"
              >
                {track}
              </span>
            ))}
          </div>
          <Link
            href="/contact?intent=education"
            className="group text-foreground t-body-sm inline-flex items-center gap-2 font-medium"
          >
            Request the curriculum
            <Icon
              icon={ArrowRight}
              size="xs"
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Section>

      {/* ─── Who it's for ─── */}
      <Section id="audience" rhythm="default">
        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-5">
            <Reveal animation="fade">
              <span className="t-eyebrow">Who It&rsquo;s For</span>
            </Reveal>
            <Reveal
              as="h2"
              delay={60}
              animation="rise"
              className="t-h2 text-foreground is-balanced mt-4"
            >
              Built for people and institutions that take capability seriously.
            </Reveal>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <ul className="flex list-none flex-col gap-0 p-0">
              {[
                {
                  title: "Engineers early in their careers",
                  body: "Replace tutorial knowledge with production judgment — and a portfolio that proves the difference.",
                },
                {
                  title: "Career switchers with discipline",
                  body: "A structured path into software, data, and AI, measured by what you can build rather than what you have watched.",
                },
                {
                  title: "Colleges & institutions",
                  body: "Industry-grade training that ends in shipped work, verified credentials, and employable graduates.",
                },
              ].map((item, i) => (
                // `as="li"` keeps the item a direct child of the <ul> — a <div>
                // wrapper would break the list structure (axe `list`/`listitem`,
                // Phase 13).
                <Reveal
                  key={item.title}
                  as="li"
                  delay={i * 80}
                  animation="rise"
                  className="border-border flex flex-col gap-2 border-t py-6"
                >
                  <span className="text-foreground text-[1.125rem] font-medium tracking-[-0.015em]">
                    {item.title}
                  </span>
                  <span className="t-body-sm t-muted leading-relaxed">{item.body}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <FAQBlock
        id="faq"
        title="The questions that decide it."
        description="Admission, workload, credentials, partnerships — the answers participants and institutions ask for before committing."
        items={EDUCATION_FAQ}
      />

      <DivisionLinks current="education" />

      <GroupCta
        title="Develop with Shribhuti."
        description="Apply as a participant, or bring your institution a program that ends in verified, employable capability."
        primaryLabel="Start a Conversation"
        primaryHref="/contact?intent=education"
        secondaryLabel="Our Companies"
        secondaryHref="/companies"
      />
    </>
  );
}
