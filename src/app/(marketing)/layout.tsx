import { type ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { CookieBanner } from "@/components/ui/cookie-banner";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageAnalytics } from "@/components/analytics/page-analytics";

/**
 * Marketing layout — the public face of SHRIBHUTI GROUP.
 *
 * Deliberately thin: hairline header, content channel, colophon footer. No
 * ambient WebGL, no particle fields — the atmosphere lives inside each page's
 * hero, where it can be art-directed (and budgeted) per route. Keeping the
 * chrome JavaScript-free is what holds Lighthouse at 100. `PageAnalytics`
 * renders null and contributes one tiny effect — the measurement pipe the
 * experimentation framework (GROWTH_PLAYBOOK §3) measures through.
 */
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main
        id="main"
        tabIndex={-1}
        className="relative z-[10] pt-[var(--header-h)] focus:outline-none"
      >
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <CookieBanner />
      <PageAnalytics />
    </>
  );
}
