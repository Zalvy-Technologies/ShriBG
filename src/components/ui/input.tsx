"use client";

import { type InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

/**
 * `Input` — Accessible form input with consistent SHRIBHUTI styling.
 *
 * Uses design tokens for border, background, focus ring, and error states.
 * Includes optional label, error message, and helper text.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, helperText, className, id, ...rest },
  ref,
) {
  const inputId = id ?? `input-${Math.random().toString(36).slice(2, 9)}`;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="text-caption t-subtle mb-1.5 block font-semibold">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={
          `${error ? errorId : ""} ${helperText ? helperId : ""}`.trim() || undefined
        }
        className={cn(
          "border-border bg-surface/75 text-body-sm text-foreground placeholder:text-foreground-subtle w-full rounded-xl border px-3.5 py-2.5 shadow-[inset_0_1px_0_0_var(--token-hairline)]",
          "duration-quick transition-all",
          "focus:ring-[rgb(var(--token-iris)/0.25)] focus:border-[rgb(var(--token-iris))] focus:ring-2 focus:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "hover:border-border-strong",
          error && "border-danger focus:ring-danger/40 focus:border-danger",
          className,
        )}
        {...rest}
      />
      {error && (
        <p id={errorId} className="text-caption text-danger mt-1.5" role="alert">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p id={helperId} className="text-caption t-subtle mt-1.5">
          {helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = "Input";
