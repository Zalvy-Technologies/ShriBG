import { Suspense } from "react";
import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/page-metadata";
import { faqSchema } from "@/lib/json-ld";
import { JsonLd } from "@/components/ui/json-ld";
import { FAQBlock } from "@/components/sections/faq-block";
import { DivisionLinks } from "@/components/sections/division-links";
import { CONTACT_FAQ } from "@/data/faq";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Talk to Shribhuti Group about enterprise deployments, partnerships, talent programs, or ventures — every inquiry receives a response from a person who can act on it.",
  path: "/contact",
});

/** The visible FAQ below the form and its schema are fed by one array. */
const contactFaqJsonLd = faqSchema(CONTACT_FAQ);

/**
 * CONTACT — server shell.
 *
 * The form itself is a client experience (controlled inputs, inline
 * validation, submit states), so the route is split: this server file owns
 * the metadata, canonical URL, FAQ (visible copy + `FAQPage` schema from a
 * single source), while `contact-form.tsx` owns the interaction. Next
 * ignores `export const metadata` inside client components — keeping them
 * apart is what makes `/contact` indexable with its own title.
 */
export default function ContactPage() {
  return (
    <>
      <JsonLd id="jsonld-contact-faq" data={contactFaqJsonLd} />
      {/*
        The form reads `?intent=` via `useSearchParams`, which must sit
        behind a Suspense boundary for the static prerender of /contact
        (Phase 6 stage-aware preselect).
      */}
      <Suspense fallback={null}>
        <ContactForm />
      </Suspense>
      <FAQBlock
        id="faq"
        title="Before you write."
        description="The questions the group hears most — answered the same way the form is: directly, and with a commitment attached."
        items={CONTACT_FAQ}
      />
      <DivisionLinks />
    </>
  );
}
