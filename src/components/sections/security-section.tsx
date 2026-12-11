import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SECURITY_CONTROLS } from "@/data/security";

/**
 * `SecuritySection` — the homepage security posture.
 *
 * Answers the brief's trust requirement without inventing a single claim:
 * every card comes from `src/data/security.ts`, whose qualification rule
 * requires each control to exist in this repository, and the evidence paths
 * recorded there are asserted to exist by `security-claims.test.ts`. The
 * section documents the site you are reading — content security, request
 * verification, rate limits, headers, access control, and private
 * measurement — rather than a posture the codebase cannot demonstrate.
 */
export function SecuritySection() {
  return (
    <Section
      id="security"
      eyebrow="Security"
      title="The controls behind every request."
      description="Applied to this site itself — six protections, each implemented in the code that serves these pages and each stated plainly enough to check."
      rhythm="default"
    >
      <ul className="grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
        {SECURITY_CONTROLS.map((control, i) => (
          <Reveal
            key={control.title}
            as="li"
            delay={(i % 3) * 70}
            animation="rise"
            className="flex"
          >
            <div className="border-border bg-surface flex h-full flex-col gap-3 rounded-2xl border p-6">
              <h3 className="text-foreground text-[0.9375rem] font-medium tracking-[-0.01em]">
                {control.title}
              </h3>
              <p className="t-caption t-muted leading-relaxed">{control.body}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      <Reveal delay={80} animation="fade">
        <Link
          href="/legal/dpa"
          className="group text-foreground t-body-sm mt-10 inline-flex items-center gap-2 font-medium"
        >
          Read the Data Processing Agreement
          <Icon
            icon={ArrowRight}
            size="xs"
            aria-hidden
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </Reveal>
    </Section>
  );
}
