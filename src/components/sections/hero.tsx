"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

import { DEFAULT_CONTACT_HREF } from "@/config/funnel";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Logo } from "@/components/layout/logo";

const EASE = [0.2, 0, 0, 1] as const;

const DIVISIONS = [
  { index: "01", name: "Technologies", href: "/technology" },
  { index: "02", name: "Education", href: "/education" },
  { index: "03", name: "Labs", href: "/labs" },
  { index: "04", name: "Ventures", href: "/ventures" },
];

/** Proof index — structural, checkable facts. The plate states evidence, not
 *  a fourth repetition of the division list (nav, strip, and index own that). */
const PROOF_STATS = [
  { value: "04", label: "Divisions" },
  { value: "01", label: "Engineering standard" },
  { value: "100%", label: "Credentials verifiable" },
];

/**
 * Home hero — the group's opening statement.
 *
 * Composition: a two-column editorial spread. Left, the headline set in mask
 * reveals (lines rise from behind their own baseline — the Stripe/Apple move);
 * right, the "group plate": a graphite lookbook cover carrying the monogram
 * and the group's proof index, which parallaxes away as the page scrolls.
 *
 * Motion is front-loaded and then silent: everything settles within ~1.4s and
 * nothing loops. `prefers-reduced-motion` collapses all of it to static.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const yPlate = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const opacityBg = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const line = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: "112%" },
          animate: { y: "0%" },
          transition: { delay, duration: 0.95, ease: EASE },
        };

  return (
    <section
      ref={ref}
      aria-labelledby="hero-headline"
      className="relative isolate flex min-h-[calc(100dvh-var(--header-h))] items-center overflow-hidden"
    >
      {/* ─── Atmosphere — gallery light from above, one cool edge ─── */}
      <motion.div
        aria-hidden
        style={reduce ? undefined : { opacity: opacityBg }}
        className="pointer-events-none absolute inset-0 -z-10"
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

        {/* One restrained signal: electric blue, right horizon */}
        <div className="absolute top-[6%] right-[-6%] hidden h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--token-iris)/0.05),transparent_72%)] lg:block" />
      </motion.div>

      <Container className="relative w-full py-20 sm:py-24 lg:py-28">
        <motion.div
          style={reduce ? undefined : { y: yContent }}
          className="grid grid-cols-12 items-center gap-10 lg:gap-8 xl:gap-14"
        >
          {/* ─── Left — the statement ─── */}
          <div className="col-span-12 flex flex-col gap-7 lg:col-span-7 xl:col-span-7">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[rgb(var(--token-accent)/0.45)]" aria-hidden />
              <span className="t-overline text-foreground-muted text-[0.6875rem]">
                Shribhuti Group
              </span>
            </motion.div>

            <h1
              id="hero-headline"
              className="text-foreground t-display-1 flex flex-col gap-[0.06em] leading-[0.94] font-[560] tracking-[-0.045em]"
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block font-[300] tracking-[-0.04em]"
                  {...line(0.1)}
                  {...(reduce ? { initial: false as const } : {})}
                >
                  Building What
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block font-[600]"
                  {...line(0.24)}
                  {...(reduce ? { initial: false as const } : {})}
                >
                  Comes{" "}
                  <em className="font-serif text-[1.06em] font-normal tracking-[-0.02em] italic">
                    Next.
                  </em>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7, ease: EASE }}
              className="t-body-lg t-muted max-w-[34rem] text-[1.0625rem] leading-[1.6]"
            >
              Four divisions, one engineering standard — the systems, talent, and companies that
              follow, built to outlast the engagement that created them.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.6, ease: EASE }}
              className="flex flex-col gap-3 pt-1 sm:flex-row"
            >
              <MagneticButton>
                <Button
                  asChild
                  variant="primary"
                  size="lg"
                  className="group h-[3.25rem] min-w-[15rem] font-[560] tracking-[-0.01em]"
                >
                  <Link href="/companies">
                    Explore Our Companies
                    <span className="inline-flex size-[1.4rem] items-center justify-center rounded-full bg-[rgb(var(--token-canvas)/0.10)] transition-colors group-hover:bg-[rgb(var(--token-canvas)/0.16)]">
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
                className="h-[3.25rem] min-w-[13rem] bg-surface-raised/40 font-[500] backdrop-blur-md"
              >
                <Link href={DEFAULT_CONTACT_HREF}>Partner With Us</Link>
              </Button>
            </motion.div>
          </div>

          {/* ─── Right — the group plate ─── */}
          <motion.div
            style={reduce ? undefined : { y: yPlate }}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.9, ease: EASE }}
            className="col-span-12 hidden will-change-transform lg:col-span-5 lg:block"
          >
            <GroupPlate />
          </motion.div>
        </motion.div>
      </Container>

      {/* ─── Division strip — the group shape, stated quietly ─── */}
      <motion.nav
        aria-label="Divisions"
        initial={reduce ? false : { opacity: 0 }}
        animate={reduce ? undefined : { opacity: 1 }}
        transition={{ delay: 1.05, duration: 0.8, ease: EASE }}
        className="absolute inset-x-0 bottom-0"
      >
        <div className="border-hairline border-t">
          <Container>
            <ul className="grid list-none grid-cols-2 gap-x-6 gap-y-3 p-0 py-4 sm:grid-cols-4 sm:gap-0">
              {DIVISIONS.map((division) => (
                <li key={division.href} className="min-w-0">
                  <Link href={division.href} className="group flex items-baseline gap-2.5 sm:gap-3">
                    <span className="t-num-tabular text-foreground-subtle font-mono text-[0.625rem] tracking-widest">
                      {division.index}
                    </span>
                    <span className="t-caption text-foreground-muted group-hover:text-foreground truncate transition-colors">
                      {division.name}
                    </span>
                    <Icon
                      icon={ArrowRight}
                      size="xs"
                      aria-hidden
                      className="text-foreground-decorative -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </motion.nav>
    </section>
  );
}

/** The graphite "lookbook cover" — monogram over the proof index. */
function GroupPlate() {
  return (
    <Link
      href="/companies"
      // No `aria-label` here: axe `label-content-name-mismatch` (Phase 13)
      // requires the accessible name to contain the link's visible text, and the
      // plate's visible text is its proof rows. The name therefore comes from
      // content — prefixed with the destination so the link's purpose is stated
      // before the plate's own contents.
      className="group relative mx-auto block aspect-[4/5] w-full max-w-[24.5rem] overflow-hidden rounded-2xl border border-border bg-[rgb(var(--token-surface)/0.72)] shadow-[var(--shadow-premium-card)] backdrop-blur-sm"
    >
      <span className="sr-only">Our Companies — </span>

      {/* Inset top highlight — the luxury tell */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
      />

      <span className="flex h-full flex-col">
        <span className="flex items-center justify-between border-b border-border px-6 py-4">
          <span className="t-overline text-foreground-muted text-[0.5625rem]">Shribhuti Group</span>
          {/* Whitespace-only text between flex children is not rendered, but it
              keeps the read-out as "Shribhuti Group EST. 2024" instead of the
              run-together "Shribhuti GroupEST. 2024" (Phase 13). */}
          {" "}
          <span className="t-num-tabular text-foreground-subtle font-mono text-[0.5625rem] tracking-widest">
            EST. 2024
          </span>
        </span>
        {" "}

        <span className="relative flex flex-1 items-center justify-center">
          <span
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgb(255_255_255/0.05),transparent_70%)]"
          />
          <span className="ease-standard relative transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100">
            <Logo markOnly width={172} />
          </span>
        </span>
        {" "}

        <span className="flex flex-col border-t border-border">
          {PROOF_STATS.map((stat) => (
            <span
              key={stat.label}
              className="flex items-baseline gap-3 border-b border-border px-6 py-3.5 last:border-b-0"
            >
              <span className="t-num-tabular text-foreground-subtle font-mono text-[0.625rem] tracking-widest">
                {stat.value}
              </span>
              {" "}
              <span className="t-caption text-foreground-muted group-hover:text-foreground transition-colors">
                {stat.label}
              </span>
              {/* Separates this row from the next one in the link's read-out. */}
              {" "}
            </span>
          ))}
        </span>
      </span>
    </Link>
  );
}
