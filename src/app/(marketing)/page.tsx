import type { Metadata } from "next";

import { site } from "@/lib/site";
import { SITE_URL } from "@/lib/site-url";
import { graphSchema, organizationSchema, websiteSchema } from "@/lib/json-ld";
import { JsonLd } from "@/components/ui/json-ld";
import { Hero } from "@/components/sections/hero";
import { TrustBand } from "@/components/sections/trust-band";
import { Statement } from "@/components/sections/statement";
import { DivisionsIndex } from "@/components/sections/divisions-index";
import { CapabilityGrid } from "@/components/sections/capability-grid";
import { OperatingStandard } from "@/components/sections/operating-standard";
import { EvidenceSection } from "@/components/sections/evidence-card";
import { Testimonials } from "@/components/sections/testimonials";
import { SecuritySection } from "@/components/sections/security-section";
import { MidPageCta } from "@/components/sections/mid-page-cta";
import { Principles } from "@/components/sections/principles";
import { InsightsTeaser } from "@/components/sections/insights-teaser";
import { VisionQuote } from "@/components/sections/vision-quote";
import { LogoWall } from "@/components/sections/logo-wall";
import { GroupCta } from "@/components/sections/group-cta";

export const metadata: Metadata = {
  // `absolute` keeps the root layout's " — SHRIBHUTI GROUP" template from
  // doubling up on the brand name.
  title: { absolute: `${site.name} — ${site.tagline}` },
  description: site.description,
  keywords: [
    "Shribhuti Group",
    "business group India",
    "AI systems",
    "enterprise software",
    "talent development",
    "technology ventures",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: `${site.legalName} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: site.twitterHandle,
    creator: site.twitterHandle,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [site.ogImage],
  },
};

/**
 * SHRIBHUTI GROUP homepage.
 *
 * Narrative order — statement, proof, structure, capability, standard,
 * character, vision, ask:
 *  Hero → TrustBand (checkable proof above the fold-2) → Statement (spine) →
 *  Divisions (the shape of the group) → Capabilities (what the group builds) →
 *  Operating Standard (how it works) → Evidence (measured outcomes; renders
 *  only from `src/data/proof.ts`) → Testimonials (named voices; same gate) →
 *  Security (the controls this site actually ships with) → MidPageCta
 *  (the mid-page ask) → Principles (how it operates) → Insights (the
 *  reasoning, published) → Founder vision → LogoWall (real relationships
 *  only) → CTA.
 *
 * Everything above the fold is server-rendered; sections below are pure CSS
 * reveals (IntersectionObserver) so the critical path stays JavaScript-light.
 */
export default function HomePage() {
  return (
    <>
      <JsonLd id="jsonld-home" data={graphSchema([organizationSchema(), websiteSchema()])} />
      <Hero />
      <TrustBand />
      <Statement />
      <DivisionsIndex />
      <CapabilityGrid />
      <OperatingStandard />
      <EvidenceSection />
      <Testimonials />
      <SecuritySection />
      <MidPageCta
        title="Bring us a system worth operating."
        description="Every engagement starts the same way — an architecture conversation, not a sales call."
        primaryLabel="Discuss a Deployment"
        primaryHref="/contact?intent=enterprise"
        secondaryLabel="See How We Work"
        secondaryHref="/technology#engagement"
      />
      <Principles />
      <InsightsTeaser />
      <VisionQuote />
      <LogoWall />
      <GroupCta />
    </>
  );
}
