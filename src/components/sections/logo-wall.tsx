import { PARTNER_LOGOS } from "@/data/proof";

/**
 * `LogoWall` — institutional reinforcement, strictly data-gated.
 *
 * Renders only from `src/data/proof.ts` and refuses empty input: with no
 * confirmed relationships it returns `null` rather than shipping placeholder
 * marks. Names are set in the brand's own type — honest text, not invented
 * logo art — until licensed marks exist for real partners.
 */
export function LogoWall() {
  if (PARTNER_LOGOS.length === 0) return null;

  return (
    <section aria-label="Organizations the group works with" className="border-border border-t">
      <div className="mx-auto flex max-w-[72rem] flex-col gap-7 px-6 py-14 md:px-10 md:py-16">
        <p className="t-overline text-foreground-subtle text-center">Trusted by</p>
        <ul className="flex list-none flex-wrap items-center justify-center gap-x-10 gap-y-4 p-0">
          {PARTNER_LOGOS.map((logo) => (
            <li key={logo.name} className="text-foreground-muted text-[1.0625rem] font-medium tracking-[-0.01em]">
              {logo.href ? (
                <a
                  href={logo.href}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="hover:text-foreground transition-colors duration-200"
                >
                  {logo.name}
                </a>
              ) : (
                logo.name
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
