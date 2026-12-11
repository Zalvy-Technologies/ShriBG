import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

/**
 * `VisionQuote` — the founder's line, given a full panel, with the
 * institution speaking directly beneath it.
 *
 * HumanAnchor (audit §5.4): one quote, one attribution, no portrait —
 * institutions sign statements, startups sign selfies. The panel then
 * reinforces the person with the institution's own voice (the
 * location-independent standards line, §7.4): serif italic is the founder,
 * sans is the group, and the two together are named accountability rather
 * than personality marketing. Graphite panel, single top highlight.
 */
export function VisionQuote({
  quote = "We are building an institution that compounds capability — intelligent systems, practical talent, and the ventures that connect them.",
}: {
  quote?: string;
}) {
  return (
    <section aria-label="Vision" className="relative">
      <Container>
        <Reveal animation="rise">
          <div className="border-border bg-surface-raised/70 relative overflow-hidden rounded-3xl border px-7 py-12 md:px-14 md:py-16">
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_20%_0%,rgb(var(--token-iris)/0.05),transparent_65%)]"
            />

            <figure className="relative m-0">
              <blockquote className="mx-auto max-w-[46rem] text-center">
                <p className="text-foreground font-serif text-[1.6rem] leading-[1.35] font-normal tracking-[-0.01em] italic md:text-[2.125rem]">
                  “{quote}”
                </p>
              </blockquote>

              <figcaption className="mt-10 flex flex-col items-center gap-1.5">
                <span className="text-foreground t-body-sm font-medium">{site.founder}</span>
                <span className="t-caption t-subtle tracking-[0.14em] uppercase">
                  Founder, {site.legalName}
                </span>
              </figcaption>
            </figure>

            {/* Institutional reinforcement — the group's voice under the founder's. */}
            <div
              aria-hidden
              className="bg-border relative mx-auto my-9 h-px max-w-[34rem] bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
            />
            <p className="text-foreground-muted t-body-sm relative mx-auto max-w-[42rem] text-center leading-relaxed">
              Standards are not location-dependent. The group holds one engineering bar across four
              divisions — the same one it intends to hold across every market it enters.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
