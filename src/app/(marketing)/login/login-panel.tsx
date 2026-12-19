"use client";

import { type SyntheticEvent, useState } from "react";
import { Lock } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Link } from "@/components/ui/link";
import { Logo } from "@/components/layout/logo";

export function LoginPanel() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    setSubmitting(true);
  };

  return (
    <div className="relative isolate flex min-h-[84dvh] items-center justify-center overflow-hidden py-24">
      {/* Subtle gallery atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[10%] left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--token-iris)/0.11),transparent_70%)]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(rgb(var(--token-foreground)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--token-foreground)) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "radial-gradient(ellipse 65% 60% at 50% 45%, #000 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 65% 60% at 50% 45%, #000 20%, transparent 75%)",
          }}
        />
      </div>

      <Container width="narrow">
        <div className="atelier-panel relative mx-auto flex max-w-md flex-col items-center gap-8 overflow-hidden rounded-3xl border p-8 sm:p-10">
          {/* Corner registration marks */}
          <span aria-hidden className="pointer-events-none absolute top-4 left-4 size-3 border-t border-l border-[var(--token-champagne-hairline)]" />
          <span aria-hidden className="pointer-events-none absolute top-4 right-4 size-3 border-t border-r border-[var(--token-champagne-hairline)]" />
          <span aria-hidden className="pointer-events-none absolute bottom-4 left-4 size-3 border-b border-l border-[var(--token-champagne-hairline)]" />
          <span aria-hidden className="pointer-events-none absolute bottom-4 right-4 size-3 border-b border-r border-[var(--token-champagne-hairline)]" />

          <div className="flex flex-col items-center gap-4">
            <Link href="/" aria-label="SHRIBHUTI GROUP — home" silentFocus>
              <Logo />
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--token-champagne-hairline)] bg-[rgb(var(--token-iris)/0.08)] px-3 py-1 font-mono text-xs tracking-[0.16em] text-[rgb(var(--token-iris))] uppercase">
              <Icon icon={Lock} size="xs" aria-hidden />
              Private Portal
            </span>
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="t-h2 text-foreground is-balanced">
              Sign in to your{" "}
              <em className="t-gradient-iris font-serif text-[1.06em] font-normal italic">
                workspace
              </em>
            </h1>
            <p className="t-body-sm t-muted">Enter your email and password to continue.</p>
          </div>

          <form noValidate onSubmit={handleSubmit} className="flex w-full flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="t-body-sm text-foreground font-medium">
                Work email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                className="h-12"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="t-body-sm text-foreground font-medium">
                Password
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                placeholder="Enter your password"
                className="h-12"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={submitting}
              aria-busy={submitting}
              className="mt-2 h-12 rounded-xl"
            >
              {submitting ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <p className="t-caption t-muted border-hairline w-full border-t pt-6 text-center">
            Need access? Contact your workspace administrator. Don&rsquo;t have an account?{" "}
            <Link
              href="/contact?intent=media"
              className="text-foreground hover:text-[rgb(var(--token-iris))] underline decoration-[rgb(var(--token-iris)/0.5)] underline-offset-4 transition-colors"
            >
              Contact us
            </Link>
            .
          </p>
        </div>
      </Container>
    </div>
  );
}
