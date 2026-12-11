import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import type { FaqItem } from "@/data/faq";

interface FAQBlockProps {
  /** Section anchor — add to a page's `SectionIndex` when present. */
  id?: string;
  title: string;
  description?: string;
  items: FaqItem[];
}

/**
 * `FAQBlock` — the visible half of the FAQ contract.
 *
 * Questions and answers render as a definition list (`<dt>`/`<dd>`), which
 * is both the correct semantics for term–answer pairs and the shape
 * `faqSchema` mirrors — the page and the structured data are fed by the
 * same array, so they cannot disagree. Data-gated: empty input renders
 * nothing, because a schema with no visible questions is a rich-result
 * violation and a reader with no answers is a dead end.
 */
export function FAQBlock({ id, title, description, items }: FAQBlockProps) {
  if (items.length === 0) return null;

  return (
    <Section id={id} eyebrow="Questions" title={title} description={description} rhythm="default">
      <dl className="m-0 max-w-[48rem]">
        {items.map((item, i) => (
          // One div level between <dl> and <dt>/<dd> — HTML permits a div to
          // group each dt/dd pair, but not two levels of them (axe
          // `definition-list`/`dlitem`; the grid + border styles live on the
          // same element so the rendered layout is unchanged).
          <Reveal
            key={item.question}
            delay={i * 60}
            animation="rise"
            className="border-border grid grid-cols-1 gap-2 border-t py-6 last:border-b md:grid-cols-12 md:gap-8"
          >
            <dt className="text-foreground text-[1.0625rem] font-medium tracking-[-0.01em] is-balanced md:col-span-5">
              {item.question}
            </dt>
            <dd className="t-body-sm t-muted m-0 leading-relaxed md:col-span-7">{item.answer}</dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
