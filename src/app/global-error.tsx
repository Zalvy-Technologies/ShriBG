"use client";

import { useEffect } from "react";
import { AlertOctagon, RefreshCw } from "lucide-react";

export default function GlobalErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[shribhuti:global_error]", error);
  }, [error]);

  return (
    <html lang="en" data-theme="dark">
      <body className="bg-canvas text-foreground flex min-h-screen items-center justify-center p-6 text-center font-sans antialiased">
        <div className="border-border bg-surface w-full max-w-md space-y-6 rounded-3xl border p-8">
          <div className="bg-danger/10 text-danger mx-auto flex size-16 items-center justify-center rounded-2xl">
            <AlertOctagon className="size-8" />
          </div>
          <div>
            <h1 className="text-foreground mb-2 text-2xl font-bold">Critical Application Error</h1>
            <p className="text-foreground-muted text-sm">
              A global exception occurred in the root document layout.
            </p>
          </div>
          <button
            onClick={() => {
              reset();
            }}
            className="bg-accent text-accent-foreground hover:brightness-105 flex h-11 w-full items-center justify-center gap-2 rounded-xl px-6 font-medium transition-colors"
          >
            <RefreshCw className="size-4" /> Reload System
          </button>
        </div>
      </body>
    </html>
  );
}
