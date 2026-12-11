"use client";

import { useState } from "react";
import { Download, RefreshCw, AlertTriangle, Eye } from "lucide-react";

interface LogEntry {
  id: string;
  timestamp: string;
  level: "ERROR" | "WARN" | "INFO" | "DEBUG";
  source: string;
  message: string;
  stackTrace?: string;
}

const mockLogs: LogEntry[] = [
  {
    id: "LOG-501",
    timestamp: "2026-07-23 08:14:02.941",
    level: "ERROR",
    source: "api/verify",
    message: "Rate limit threshold exceeded for IP 192.168.1.104",
    stackTrace:
      "Error: Rate limit threshold exceeded\n    at RateLimiter.verify (src/lib/security/csrf.ts:42)\n    at APIHandler (src/server/middleware/api-handler.ts:18)",
  },
  {
    id: "LOG-502",
    timestamp: "2026-07-23 08:12:44.102",
    level: "WARN",
    source: "services/email",
    message: "SMTP provider response latency > 1200ms",
  },
  {
    id: "LOG-503",
    timestamp: "2026-07-23 08:10:11.890",
    level: "INFO",
    source: "auth/session",
    message: "User alex.drake@shribhuti.internal authenticated via OAuth 2.0",
  },
  {
    id: "LOG-504",
    timestamp: "2026-07-23 08:05:00.000",
    level: "INFO",
    source: "cron/backup",
    message: "Automated database snapshot completed (3.4 GB compressed)",
  },
];

export default function AdminLogsPage() {
  const [selectedLevel, setSelectedLevel] = useState<string>("ALL");
  const [activeTrace, setActiveTrace] = useState<LogEntry | null>(null);

  const filteredLogs = mockLogs.filter(
    (log) => selectedLevel === "ALL" || log.level === selectedLevel,
  );

  const getLevelBadge = (level: LogEntry["level"]) => {
    switch (level) {
      case "ERROR":
        return (
          <span className="rounded border border-danger/20 bg-danger/10 px-2 py-0.5 font-mono text-[10px] font-bold text-danger">
            ERROR
          </span>
        );
      case "WARN":
        return (
          <span className="rounded border border-warning/20 bg-warning/10 px-2 py-0.5 font-mono text-[10px] font-bold text-warning">
            WARN
          </span>
        );
      case "INFO":
        return (
          <span className="rounded border border-info/20 bg-info/10 px-2 py-0.5 font-mono text-[10px] font-bold text-info">
            INFO
          </span>
        );
      default:
        return (
          <span className="rounded bg-surface-overlay px-2 py-0.5 font-mono text-[10px] font-bold text-foreground-subtle">
            DEBUG
          </span>
        );
    }
  };

  return (
    <div className="animate-in fade-in space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            System Logs & Execution Stream
          </h1>
          <p className="mt-1 text-xs text-foreground-subtle">
            Inspect live system output, runtime errors, and stack trace logs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 rounded-xl bg-surface-overlay px-3 py-2 text-xs font-semibold text-foreground-muted">
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Live Stream</span>
          </button>
          <button className="flex items-center gap-1.5 rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-accent-foreground shadow-md shadow-accent/20">
            <Download className="h-3.5 w-3.5" />
            <span>Export Log File</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {["ALL", "ERROR", "WARN", "INFO", "DEBUG"].map((level) => (
          <button
            key={level}
            onClick={() => {
              setSelectedLevel(level);
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
              selectedLevel === level
                ? "bg-accent text-accent-foreground shadow-md shadow-accent/20"
                : "border border-border bg-surface text-foreground"
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      <div className="custom-scrollbar space-y-2 overflow-x-auto rounded-2xl border border-border bg-surface-raised p-4 font-mono text-xs text-foreground-subtle">
        {filteredLogs.map((log) => (
          <div
            key={log.id}
            className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-surface-overlay"
          >
            <span className="flex-shrink-0 text-[11px] text-foreground-subtle">{log.timestamp}</span>
            <div className="flex-shrink-0">{getLevelBadge(log.level)}</div>
            <span className="flex-shrink-0 font-semibold text-iris">[{log.source}]</span>
            <span className="flex-1 text-foreground">{log.message}</span>
            {log.stackTrace && (
              <button
                onClick={() => {
                  setActiveTrace(log);
                }}
                className="flex flex-shrink-0 items-center gap-1 text-[10px] text-warning hover:underline"
              >
                <Eye className="h-3 w-3" /> Stack Trace
              </button>
            )}
          </div>
        ))}
      </div>

      {activeTrace && (
        <div className="animate-in fade-in fixed inset-0 z-50 flex items-center justify-center bg-surface-overlay/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl space-y-4 rounded-3xl border border-border bg-surface-raised p-6 font-mono text-xs shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="flex items-center gap-2 font-bold text-foreground">
                <AlertTriangle className="h-4 w-4 text-danger" />
                <span>Stack Trace Inspector - {activeTrace.id}</span>
              </h3>
              <button
                onClick={() => {
                  setActiveTrace(null);
                }}
                className="text-foreground-subtle hover:text-foreground"
              >
                Close
              </button>
            </div>

            <p className="font-semibold text-danger">{activeTrace.message}</p>
            <pre className="overflow-x-auto rounded-xl bg-surface-raised p-4 text-foreground-subtle">
              {activeTrace.stackTrace}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
