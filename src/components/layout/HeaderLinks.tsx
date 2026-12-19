import Link from "next/link";
import { cn } from "@/lib/cn";

interface NavRouteLinkProps {
  pathname: string;
  activeRule: string;
  className?: string;
}

/**
 * `NavRouteLinks` — static top-level navigation links rendered as a server
 * component. These `<Link>` elements need no client-side interactivity, so
 * rendering them on the server removes them from the client hydration
 * payload.
 */
export function NavRouteLinks({
  pathname,
  activeRule,
  className,
}: NavRouteLinkProps) {
  const isCurrent = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  const navRoutes = [
    { label: "Technology", href: "/technology" },
    { label: "Education", href: "/education" },
    { label: "Labs", href: "/labs" },
    { label: "Ventures", href: "/ventures" },
    { label: "Insights", href: "/insights" },
  ];

  return (
    <>
      {navRoutes.map((route) => {
        const current = isCurrent(route.href);
        return (
          <Link
            key={route.href}
            href={route.href}
            aria-current={current ? "page" : undefined}
            className={cn(
              "inline-flex h-9 items-center rounded-md px-3 py-2 text-sm font-medium",
              "text-foreground-muted hover:text-foreground hover:bg-surface-overlay",
              "duration-quick transition-colors",
              current && cn("text-foreground", activeRule),
              className,
            )}
          >
            {route.label}
          </Link>
        );
      })}
    </>
  );
}
