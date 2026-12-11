import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { TESTIMONIALS } from "@/data/proof";

/**
 * `Testimonials` — the named-voice proof band.
 *
 * Data-gated exactly like `EvidenceSection` and `LogoWall`: with an empty
 * `TESTIMONIALS` array it returns `null`, so the homepage can never display
 * a quotation that does not exist. `src/data/proof.ts` qualification rules
 * apply — a quote enters the array only when a real person has approved it
 * under their own name, role, and organisation.
 */
export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="In their words."
      description="Signed, attributable, and permissioned — a quotation appears here only when the person behind it can be named."
      rhythm="default"
    >
      <ul className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((testimonial, i) => (
          <Reveal
            key={`${testimonial.name}-${testimonial.organisation}`}
            as="li"
            delay={(i % 3) * 80}
            animation="rise"
            className="flex"
          >
            <figure className="border-border bg-surface m-0 flex h-full flex-col gap-5 rounded-2xl border p-6">
              <blockquote className="text-foreground t-body m-0 leading-relaxed">
                {testimonial.quote}
              </blockquote>
              <figcaption className="border-border flex flex-col gap-1 border-t pt-4">
                <span className="text-foreground text-sm font-medium">{testimonial.name}</span>
                <span className="t-caption t-subtle">
                  {testimonial.role}, {testimonial.organisation}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
