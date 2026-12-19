"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Logo } from "@/components/layout/logo";

/** Proof index — structural, checkable facts. The plate states evidence, not
 *  a repetition of the division list (nav and the companies index own that). */
const PROOF_STATS = [
  { value: "04", label: "Divisions" },
  { value: "01", label: "Engineering standard" },
];

/**
 * Home hero — the group's opening statement.
 *
 * Composition: a two-column editorial spread. Left, the headline set in mask
 * reveals; right, a large champagne hairline signature over one proof register.
 * Both columns reserve their geometry in server HTML, so the draw-on animation
 * and web fonts cannot move the layout.
 *
 * Scroll parallax and the one-time draw are disabled under reduced motion.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (
      !section ||
      typeof window.matchMedia !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const distance = Math.max(section.offsetHeight, 1);
        const progress = Math.min(Math.max(-rect.top / distance, 0), 1);
        section.style.setProperty("--hero-content-y", `${String(progress * 36)}px`);
        section.style.setProperty("--hero-plate-y", `${String(progress * 64)}px`);
        section.style.setProperty("--hero-bg-opacity", String(1 - Math.min(progress / 0.7, 1)));
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-headline"
      className="relative isolate flex min-h-[calc(100dvh-var(--header-h))] items-center overflow-hidden lg:min-h-[calc(82dvh-var(--header-h))]"
    >
      {/* ─── Atmosphere — gallery light from above, one cool edge ─── */}
      <div
        aria-hidden
        className="hero-atmosphere pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[var(--token-gradient-canvas)] opacity-70" />

        {/* Hairline grid — architectural cadence, barely there */}
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{
            backgroundImage:
              "linear-gradient(rgb(var(--token-foreground)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--token-foreground)) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
            maskImage: "radial-gradient(ellipse 92% 85% at 50% 20%, #000 28%, transparent 74%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 92% 85% at 50% 20%, #000 28%, transparent 74%)",
          }}
        />

        {/* Horizon hairline under the header */}
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-hairline),transparent)]" />

        {/* One restrained signal: champagne gold aura, right horizon */}
        <div className="absolute top-[4%] right-[-6%] hidden h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--token-iris)/0.11),transparent_70%)] lg:block" />
        <div className="absolute bottom-[-18%] left-[-8%] hidden h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--token-accent)/0.05),transparent_72%)] lg:block" />
      </div>

      <Container className="relative w-full py-16 sm:py-20">
        <div
          className="hero-content grid grid-cols-12 items-center gap-x-0 gap-y-10 lg:gap-8 xl:gap-14"
        >
          {/* ─── Left — the statement ─── */}
          <div className="col-span-12 flex flex-col gap-7 lg:col-span-7 xl:col-span-7">
            <div className="flex items-center gap-3">
              <span
                className="inline-flex size-1.5 rounded-full bg-[rgb(var(--token-iris))] shadow-[0_0_10px_rgb(var(--token-iris)/0.75)]"
                aria-hidden
              />
              <span className="h-px w-8 bg-[linear-gradient(90deg,rgb(var(--token-iris)/0.75),rgb(var(--token-accent)/0.2))]" aria-hidden />
              <span className="t-overline text-foreground-muted text-xs tracking-[0.22em]">
                Shribhuti Group
              </span>
            </div>

            <h1
              id="hero-headline"
              className="text-foreground t-display-1 flex flex-col gap-[0.06em] leading-[0.94] font-[560] tracking-[-0.045em]"
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="block font-[300] tracking-[-0.04em]">
                  Building What
                </span>
              </span>
              {" "}
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="block font-[600]">
                  Comes{" "}
                  <em className="t-gradient-iris font-serif text-[1.08em] font-normal tracking-[-0.02em] italic">
                    Next.
                  </em>
                </span>
              </span>
            </h1>

            <p className="t-body-lg t-muted max-w-[34rem] text-[1.0625rem] leading-[1.65]">
              AI software and intelligent automation for business. Virtual internships with real
              projects and mentorship for students. Precision in everything we build.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <MagneticButton>
                <Button
                  asChild
                  variant="primary"
                  size="lg"
                  className="group h-[3.35rem] min-w-[15rem] rounded-xl font-[560] tracking-[-0.01em]"
                >
                  <Link href="/contact?intent=enterprise">
                    Start a project
                    <span className="inline-flex size-[1.45rem] items-center justify-center rounded-full bg-[rgb(var(--token-canvas)/0.12)] transition-colors group-hover:bg-[rgb(var(--token-canvas)/0.2)]">
                      <Icon
                        icon={ArrowRight}
                        size="xs"
                        aria-hidden
                        strokeWidth={2}
                        className="transition-transform group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
                      />
                    </span>
                  </Link>
                </Button>
              </MagneticButton>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="bg-surface-raised/60 hover:border-[var(--token-champagne-hairline)] h-[3.35rem] min-w-[13rem] rounded-xl font-[500] backdrop-blur-md"
              >
                <Link href="/internships">Apply for an internship</Link>
              </Button>
            </div>
          </div>

          {/* ─── Right — brand signature and the single proof register ─── */}
          <div className="hero-plate col-span-12 hidden lg:col-span-5 lg:block">
            <GroupPlate />
          </div>
        </div>
      </Container>

    </section>
  );
}

/** A fixed-size brand signature framed in an obsidian-and-champagne atelier vitrine. */
function GroupPlate() {
  return (
    <div className="atelier-panel mx-auto flex w-full max-w-[29rem] flex-col gap-7 overflow-hidden rounded-3xl border p-7 xl:p-8">
      {/* Subtle architectural corner ticks */}
      <span aria-hidden className="pointer-events-none absolute top-4 left-4 size-3 border-t border-l border-[var(--token-champagne-hairline)]" />
      <span aria-hidden className="pointer-events-none absolute top-4 right-4 size-3 border-t border-r border-[var(--token-champagne-hairline)]" />
      <span aria-hidden className="pointer-events-none absolute bottom-4 left-4 size-3 border-b border-l border-[var(--token-champagne-hairline)]" />
      <span aria-hidden className="pointer-events-none absolute bottom-4 right-4 size-3 border-b border-r border-[var(--token-champagne-hairline)]" />

      {/* Atelier register header */}
      <div className="relative flex items-center justify-between border-b border-[var(--token-hairline)] pb-4">
        <span className="t-overline text-foreground-subtle text-xs tracking-[0.22em]">
          Atelier Crest
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[rgb(var(--token-iris))]">
          <span className="size-1.5 rounded-full bg-[rgb(var(--token-iris))]" aria-hidden />
          MARK I
        </span>
      </div>

      {/* Monogram vitrine with concentric orbital hairlines */}
      <div className="hero-signature relative flex aspect-[3/2] items-center justify-center" aria-hidden>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,rgb(var(--token-iris)/0.14),transparent_72%)]" />
        <div className="pointer-events-none absolute size-52 rounded-full border border-[rgb(var(--token-iris)/0.14)]" />
        <div className="pointer-events-none absolute size-68 rounded-full border border-dashed border-[var(--token-hairline)]" />
        <Logo
          markOnly
          width={384}
          height={256}
          animated
          strokeWidth={1.25}
          className="relative max-w-full text-[rgb(var(--token-iris))] opacity-75 drop-shadow-[0_0_24px_rgb(var(--token-iris)/0.25)]"
        />
      </div>

      <dl
        aria-label="Group facts"
        className="border-hairline m-0 grid grid-cols-2 border-t pt-5"
      >
        {PROOF_STATS.map((stat) => (
          <div
            key={stat.label}
            className="hero-proof-stat border-hairline flex flex-col gap-1.5 border-l px-4 first:border-l-0 first:pl-0 last:pr-0"
          >
            <dt className="t-caption text-foreground-muted order-2">{stat.label}</dt>
            {" "}
            <dd className="t-num-tabular text-foreground order-1 m-0 font-mono text-xl font-medium tracking-[-0.02em]">
              {stat.value}
            </dd>
            {" "}
          </div>
        ))}
      </dl>
    </div>
  );
}
