import { type HTMLAttributes, memo } from "react";
import { cn } from "@/lib/cn";

export interface LogoProps extends HTMLAttributes<HTMLSpanElement> {
  /** Width/size of the monogram in `px`. */
  width?: number;
  /** Height in `px` (defaults to width if not specified). */
  height?: number;
  /** When `true`, omits the wordmark and renders the monogram alone. */
  markOnly?: boolean;
  /** Custom className */
  className?: string;
  /** Kept for API compatibility — the monogram is inline SVG, never lazy. */
  priority?: boolean;
}

/**
 * `Logo` — SHRIBHUTI GROUP's official identity lockup.
 *
 * - **Monogram:** a geometric serpentine *S* drawn as a single stroked path —
 *   legible down to 16px, works in one colour, no image asset required.
 * - **Wordmark:** `SHRIBHUTI` over `GROUP` in tracked small caps — the parent
 *   brand always carries its descriptor, never the divisions' names.
 *
 * Rendered as real text for screen readers; the decorative path is aria-hidden.
 */
export const Logo = memo(function Logo({
  width = 30,
  height,
  markOnly = false,
  className,
  priority: _priority,
  ...props
}: LogoProps) {
  const size = width;
  const markHeight = height ?? size;

  const mark = (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={markHeight}
      aria-hidden="true"
      focusable="false"
      className="text-foreground shrink-0"
      style={{ width: `${String(size)}px`, height: `${String(markHeight)}px` }}
    >
      <defs>
        <linearGradient
          id="shribhuti-mark-chrome"
          x1="8"
          y1="6"
          x2="32"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="currentColor" stopOpacity="1" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <path
        d="M30 8 H17 A6 6 0 0 0 17 20 H23 A6 6 0 0 1 23 32 H10"
        fill="none"
        stroke="url(#shribhuti-mark-chrome)"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (markOnly) {
    return (
      <span
        className={cn("inline-flex shrink-0 items-center justify-center", className)}
        {...props}
      >
        {mark}
      </span>
    );
  }

  return (
    <span
      className={cn("group inline-flex items-center gap-2.5 select-none", className)}
      {...props}
    >
      {mark}
      <span className="flex flex-col gap-[3px] leading-none">
        <span
          className="text-foreground font-display text-[0.9375rem] font-semibold"
          style={{ letterSpacing: "0.055em" }}
        >
          SHRIBHUTI
        </span>
        {/* A whitespace text node between the two wordmark lines. The flex
            column ignores whitespace-only children for layout, but the DOM
            text becomes "SHRIBHUTI GROUP" — two words, not one run-together
            token — so the visible label matches the link's accessible name
            (axe `label-content-name-mismatch`, Phase 13). */}
        {" "}
        <span
          className="text-foreground-muted font-display text-[0.5rem] font-medium"
          style={{ letterSpacing: "0.46em" }}
        >
          GROUP
        </span>
      </span>
    </span>
  );
});
