import { type HTMLAttributes, memo } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

export interface LogoProps extends HTMLAttributes<HTMLSpanElement> {
  /** Width of the monogram in `px`; height follows the 3:2 viewBox (or gold emblem 2.4:1). */
  width?: number;
  height?: number;
  /** When `true`, omits the wordmark and renders the monogram alone. */
  markOnly?: boolean;
  /** Draw the hairline construction stroke once (used in hero signature). */
  animated?: boolean;
  /** Stroke width in viewBox units; smaller values create the hairline variant. */
  strokeWidth?: number;
  /** Force the minimal hairline SVG mark instead of the metallic gold emblem. */
  hairline?: boolean;
  className?: string;
  /** Kept for API compatibility — the monogram is always eager. */
  priority?: boolean;
}

/** The single continuous-line infinity/S path, mirrored around x=60. */
export const SHRIBHUTI_MARK_PATH =
  "M60 40C60 15 45 8 32 8C16 8 8 20 8 40C8 60 16 72 32 72C45 72 60 65 60 40C60 15 75 8 88 8C104 8 112 20 112 40C112 60 104 72 88 72C75 72 60 65 60 40Z";

/**
 * Optical stroke floor for small renders. The standard stroke (5/120) falls
 * below ~1px under 24px, which breaks the loop apart at favicon sizes; below
 * that threshold the stroke thickens so the mark still reads at 16px.
 */
export function opticalStrokeWidth(size: number, strokeWidth: number): number {
  if (size >= 24) return strokeWidth;
  return Math.max(strokeWidth, Math.ceil((1.6 * 120) / size));
}

/**
 * `Logo` — SHRIBHUTI GROUP's official metallic gold infinity-S emblem and
 * wordmark. Falls back to the continuous-line architectural SVG when
 * `animated` or `hairline` is requested. The wordmark remains real text.
 */
export const Logo = memo(function Logo({
  width = 30,
  height,
  markOnly = false,
  animated = false,
  strokeWidth = 5,
  hairline = false,
  className,
  priority: _priority,
  ...props
}: LogoProps) {
  const size = width;
  const useSvg = animated || hairline;
  const markHeight = height ?? (size * 2) / 3;

  // Natural aspect ratio of shribhuti-mark-gold-sm.webp is 256 x 106 (~2.415 : 1).
  const goldWidth = Math.round(size * 1.45);
  const goldHeight = Math.round((goldWidth * 106) / 256);

  const mark = useSvg ? (
    <svg
      viewBox="0 0 120 80"
      width={size}
      height={markHeight}
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
      style={{ width: `${String(size)}px`, height: `${String(markHeight)}px` }}
    >
      <path
        d={SHRIBHUTI_MARK_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth={opticalStrokeWidth(size, strokeWidth)}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={320}
        className={animated ? "logo-draw" : undefined}
      />
    </svg>
  ) : (
    <Image
      src="/brand/shribhuti-mark-gold-sm.webp"
      alt=""
      aria-hidden="true"
      width={goldWidth}
      height={goldHeight}
      unoptimized
      loading="eager"
      decoding="async"
      className="shrink-0 object-contain drop-shadow-[0_1px_4px_rgba(201,169,110,0.22)] transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      style={{ width: `${String(goldWidth)}px`, height: `${String(goldHeight)}px` }}
    />
  );

  if (markOnly) {
    return (
      <span
        className={cn("text-foreground inline-flex shrink-0 items-center justify-center", className)}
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
          className="text-foreground font-serif text-base leading-none font-normal"
          style={{ letterSpacing: "0.14em" }}
        >
          SHRIBHUTI
        </span>
        {/* Keeps the extracted text "SHRIBHUTI GROUP", not one run-together token. */}
        {" "}
        <span
          className="text-foreground-muted font-display text-xs font-light"
          style={{ letterSpacing: "0.3em" }}
        >
          GROUP
        </span>
      </span>
    </span>
  );
});
