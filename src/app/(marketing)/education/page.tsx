import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/page-metadata";
import { graphSchema, organizationSchema, websiteSchema } from "@/lib/json-ld";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumb, PageHero } from "@/components/layout/page-primitives";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { Icon } from "@/components/ui/icon";
import { GraduationCap } from "lucide-react";
import { DivisionLinks } from "@/components/sections/division-links";
import { GroupCta } from "@/components/sections/group-cta";

export const metadata: Metadata = buildPageMetadata({
  title: "Education",
  description:
    "Talent, built through practice. Virtual internships with real projects, mentorship, and credentials that employers can verify.",
  path: "/education",
});

const educationJsonLd = graphSchema([organizationSchema(), websiteSchema()]);

/**
 * EDUCATION — the group's talent division landing page.
 *
 * One program (Virtual Internships), two entry points, and an honest
 * note that more programs will be added as the division grows.
 */
export default function EducationPage() {
  return (
    <>
      <JsonLd id="jsonld-education" data={educationJsonLd} />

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
            Talent, built through{" "}
            <em className="font-serif text-[1.06em] font-normal italic">practice.</em>
          </>
        }
        description="One program — Virtual Internships — with real projects, mentorship, and verifiable credentials. More programs will be added as the division grows."
        actions={
          <>
            <Button asChild variant="primary" size="md" className="h-11">
              <Link href="/internships">Apply for an internship</Link>
            </Button>
            <Button asChild variant="secondary" size="md" className="h-11 ml-3">
              <Link href="/verify">Verify a credential</Link>
            </Button>
          </>
        }
      />

      <Section
        id="program"
        eyebrow="Program"
        title="Virtual Internships"
        description="Real projects, mentorship, and verifiable experience for students."
        surface="veil"
      >
        <Reveal animation="rise">
          <div className="border-border flex h-full flex-col gap-3 rounded-2xl border p-7 md:p-9">
            <span className="flex items-center gap-3">
              <Icon icon={GraduationCap} size="xl" aria-hidden className="text-accent" />
              <span className="text-foreground text-lg font-medium tracking-[-0.015em]">
                Virtual Internships
              </span>
            </span>
            <p className="t-body-sm t-muted leading-relaxed">
              Build useful work, learn from review, and leave with experience that employers can
              check. AI/ML, Web, Data, and Automation tracks — each centered on a real project.
            </p>
          </div>
        </Reveal>
      </Section>

      <GroupCta
        title="Start with talent."
        description="Apply for a virtual internship with real projects and mentorship, or check an existing credential."
        primaryLabel="Apply for an internship"
        primaryHref="/internships"
        secondaryLabel="Verify a credential"
        secondaryHref="/verify"
      />

      <DivisionLinks current="internships" />
    </>
  );
}
