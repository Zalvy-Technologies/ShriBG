"use client";

import { usePathname } from "next/navigation";

import { stageForPath, withIntent } from "@/config/funnel";
import { Link, type LinkProps } from "@/components/ui/link";

/**
 * `StageLink` — a `Link` that resolves `/contact` hrefs against the current
 * page's lead stage (Phase 6, audit §6.3).
 *
 * Site chrome rendered on the server — the footer — has no pathname at
 * render time, so this client island supplies it: footer conversion links
 * carry the same `?intent=` the header does on every route. Non-contact
 * hrefs pass through to `Link` unchanged.
 */
export function StageLink({ href, ...props }: LinkProps) {
  const pathname = usePathname();
  const resolved =
    typeof href === "string" ? withIntent(href, stageForPath(pathname).intent) : href;
  return <Link href={resolved} {...props} />;
}
