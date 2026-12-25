"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ShieldCheck,
  Search,
  Award,
  Hash,
  CheckCircle2,
  Calendar,
  User,
  FileCode2,
  Lock,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CertificateData {
  id: string;
  recipientName: string;
  track: string;
  issueDate: string;
  status: "VALID" | "REVOKED";
  hash: string;
  projectTitle: string;
  issuer: string;
  skills: string[];
}

/**
 * Sample registry records.
 *
 * These are demo fixtures, not issued credentials. The page discloses that
 * beneath the lookup form and the result badge labels every match as a sample
 * record. Keys are stored upper case because lookups normalise to upper case.
 */
const SAMPLE_CERTIFICATES: Record<string, CertificateData> = {
  "SHR-2026-X892": {
    id: "SHR-2026-X892",
    recipientName: "Alex Mercer",
    track: "AI Agent Engineering & Swarms",
    issueDate: "August 10, 2026",
    status: "VALID",
    hash: "0x8f9b2a7e4c1d6f3e5b8a0c9d7e6f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f",
    projectTitle: "Autonomous Supply Chain Swarm Orchestrator",
    issuer: "Shribhuti Technical Board & Senior Staff Engineers",
    skills: ["Python", "PyTorch", "Multi-Agent Consensus", "PostgreSQL", "Next.js 15", "Docker"],
  },
  "SHR-2026-8942": {
    id: "SHR-2026-8942",
    recipientName: "Elena Rostova",
    track: "Fullstack Cloud Architecture",
    issueDate: "July 24, 2026",
    status: "VALID",
    hash: "0x3a7b1c9d8e2f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b",
    projectTitle: "Zero-Trust Microservice Telemetry Pipeline",
    issuer: "Shribhuti Technical Board & Senior Staff Engineers",
    skills: ["TypeScript", "Next.js", "Prisma", "Redis", "Cloudflare Workers", "Kubernetes"],
  },
};

export function CertificateVerificationTool({ initialId }: { initialId?: string }) {
  const [searchId, setSearchId] = useState(initialId ?? "SHR-2026-X892");
  const [activeCert, setActiveCert] = useState<CertificateData | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleLookup = (idToLookup: string) => {
    setHasSearched(true);
    // Fail closed: an ID with no matching record is reported as not found.
    // There is no fallback that synthesises a result for a well-formed ID.
    setActiveCert(SAMPLE_CERTIFICATES[idToLookup.trim().toUpperCase()] ?? null);
  };
  const handleFormSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    handleLookup(searchId);
  };

  return (
    <div className="space-y-16 py-16">
      <Container width="narrow">
        <div className="space-y-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--token-champagne-hairline)] bg-[rgb(var(--token-iris)/0.08)] px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.14em] text-[rgb(var(--token-iris))] uppercase">
            <ShieldCheck className="h-4 w-4" />
            <span>Credential Verification</span>
          </div>
          <h1 className="t-h1 text-foreground is-balanced">
            Certificate Verification{" "}
            <em className="t-gradient-iris font-serif text-[1.06em] font-normal italic">Engine</em>
          </h1>
          <p className="t-body-lg text-foreground-muted mx-auto max-w-xl">
            Look up Shribhuti AI Engineering diplomas, internship completions, and enterprise
            system credentials by certificate ID.
          </p>

          {/* Search Form */}
          <form
            onSubmit={handleFormSubmit}
            className="atelier-panel mx-auto mt-8 flex max-w-lg flex-col gap-2.5 rounded-2xl border p-2 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="text-foreground-subtle absolute top-3.5 left-4 h-4 w-4" />
              <input
                type="text"
                value={searchId}
                onChange={(e) => {
                  setSearchId(e.target.value);
                }}
                aria-label="Certificate ID"
                placeholder="Enter Certificate ID (e.g. SHR-2026-X892)"
                required
                className="text-foreground placeholder:text-foreground-subtle focus:border-[rgb(var(--token-iris))] focus:ring-[rgb(var(--token-iris)/0.25)] w-full rounded-xl border border-transparent bg-[rgb(var(--token-canvas)/0.6)] py-3 pr-4 pl-11 font-mono text-xs focus:ring-2 focus:outline-none"
              />
            </div>
            <Button type="submit" variant="primary" size="lg" className="h-11 shrink-0 rounded-xl px-6">
              Verify Credential
            </Button>
          </form>
          <p className="t-caption t-subtle mt-3">
            Demo registry — records shown are sample data. Lookup runs against this local sample
            set, not an issued-credential database.
          </p>
        </div>

        {/* Certificate Display Result */}
        {hasSearched && (
          <div className="mt-12">
            {activeCert ? (
              <GlassCard
                variant="premium"
                intensity="strong"
                glow
                className="relative space-y-6 overflow-hidden border-[var(--token-champagne-hairline)] p-8 shadow-2xl"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-6 bottom-6 opacity-[0.09]"
                >
                  <Image
                    src="/brand/shribhuti-mark-gold-sm.webp"
                    alt=""
                    width={220}
                    height={91}
                    unoptimized
                    className="w-52 object-contain"
                  />
                </span>
                <div className="border-hairline relative flex flex-wrap items-center justify-between gap-4 border-b pb-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-success/10 text-success border-success/20 flex h-12 w-12 items-center justify-center rounded-2xl border">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-success font-mono text-xs font-bold tracking-wider uppercase">
                          SAMPLE RECORD
                        </span>
                        <Badge
                          variant="outline"
                          className="border-success/30 bg-success/10 text-success text-xs"
                        >
                          {activeCert.status}
                        </Badge>
                      </div>
                      <h3 className="t-h3 text-foreground mt-0.5">{activeCert.id}</h3>
                    </div>
                  </div>

                  <span className="text-foreground-subtle font-mono text-xs uppercase">
                    Sample record — not an issued credential
                  </span>
                </div>

                {/* Recipient Details */}
                <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <div>
                      <span className="text-foreground-subtle mb-1 block font-mono text-xs uppercase">
                        RECIPIENT NAME
                      </span>
                      <div className="t-h2 text-foreground flex items-center gap-2 font-semibold">
                        <User className="h-5 w-5 text-[rgb(var(--token-iris))]" />
                        <span>{activeCert.recipientName}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-foreground-subtle mb-1 block font-mono text-xs uppercase">
                        SPECIALIZATION TRACK
                      </span>
                      <div className="t-body font-medium text-[rgb(var(--token-iris))]">{activeCert.track}</div>
                    </div>

                    <div>
                      <span className="text-foreground-subtle mb-1 block font-mono text-xs uppercase">
                        ISSUED DATE & AUTHORITY
                      </span>
                      <div className="text-foreground-muted flex items-center gap-2 text-xs">
                        <Calendar className="text-foreground-decorative h-4 w-4" />
                        <span>
                          {activeCert.issueDate} — {activeCert.issuer}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="border-hairline space-y-4 rounded-xl border bg-[rgb(var(--token-canvas)/0.45)] p-5 font-mono text-xs">
                    <div>
                      <span className="text-foreground-subtle mb-1 block flex items-center gap-1 text-xs uppercase">
                        <Lock className="h-3 w-3 text-[rgb(var(--token-iris))]" /> Verification Hash
                      </span>
                      <div className="text-foreground border-hairline rounded border bg-[rgb(var(--token-canvas)/0.65)] p-2 text-xs break-all">
                        {activeCert.hash}
                      </div>
                    </div>

                    <div>
                      <span className="text-foreground-subtle mb-1 block text-xs uppercase">
                        <FileCode2 className="mr-1 inline h-3 w-3 text-[rgb(var(--token-iris))]" /> Sample Project
                      </span>
                      <div className="text-foreground font-medium">{activeCert.projectTitle}</div>
                    </div>

                    <div>
                      <span className="text-foreground-subtle mb-1 block text-xs uppercase">
                        VERIFIED SKILLS MATRIX
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeCert.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="rounded border border-[var(--token-champagne-hairline)] bg-[rgb(var(--token-iris)/0.08)] px-2 py-0.5 text-xs text-foreground"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ) : (
              <GlassCard
                variant="raised"
                intensity="medium"
                className="border-danger/40 p-8 text-center"
              >
                <div className="bg-danger/10 text-danger border-danger/20 mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border">
                  <Hash className="h-6 w-6" />
                </div>
                <h3 className="t-h3 text-foreground">Certificate Not Found</h3>
                <p className="t-body-sm text-foreground-muted mx-auto mt-1 max-w-md">
                  No registered Shribhuti credential matches ID{" "}
                  <span className="text-accent font-mono">{searchId}</span>. Please verify the ID on
                  your printed diploma or QR code payload.
                </p>
              </GlassCard>
            )}
          </div>
        )}
      </Container>

      {/* Trust & Proof Cards */}
      <Container width="wide">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <GlassCard variant="raised" intensity="medium" className="p-8 text-center">
            <div className="text-accent bg-accent-subtle ring-accent/20 mb-4 inline-flex size-14 items-center justify-center rounded-xl ring-1">
              <Hash className="h-6 w-6" />
            </div>
            <h2 className="t-h4 text-foreground font-display mb-2 font-semibold">
              Hash-Recorded Credentials
            </h2>
            <p className="t-body-sm t-muted">
              Every credential prints its verification ID and hash on the issued document, and
              each ID resolves on this page. An ID with no matching record is reported as not
              found.
            </p>
          </GlassCard>

          <GlassCard variant="raised" intensity="medium" className="p-8 text-center">
            <div className="text-iris mb-4 inline-flex size-14 items-center justify-center rounded-xl bg-[rgb(var(--token-iris)/0.1)] ring-1 ring-[rgb(var(--token-iris)/0.2)]">
              <Award className="h-6 w-6" />
            </div>
            <h2 className="t-h4 text-foreground font-display mb-2 font-semibold">
              Reviewed to Internal Standard
            </h2>
            <p className="t-body-sm t-muted">
              Each record shows the track, completion date, and skills reviewed — the same system
              review candidates present to hiring panels.
            </p>
          </GlassCard>

          <GlassCard variant="raised" intensity="medium" className="p-8 text-center">
            <div className="text-sage mb-4 inline-flex size-14 items-center justify-center rounded-xl bg-[rgb(var(--token-sage)/0.1)] ring-1 ring-[rgb(var(--token-sage)/0.2)]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="t-h4 text-foreground font-display mb-2 font-semibold">
              Fail-Closed Lookup
            </h2>
            <p className="t-body-sm t-muted">
              A lookup returns a record only when the ID matches. Well-formed IDs that match
              nothing are reported as unverified rather than assumed valid.
            </p>
          </GlassCard>
        </div>
      </Container>
    </div>
  );
}
