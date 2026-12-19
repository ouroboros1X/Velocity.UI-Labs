"use client";

import React, { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Copy, Pause, Play, Search, Terminal } from "lucide-react";

export type DeploymentLogsBlockVariant = "Live" | "Archived";

export interface DeploymentLogsBlockProps {
  variant?: DeploymentLogsBlockVariant;
  className?: string;
}

type LogLevel = "ALL" | "INFO" | "WARN" | "ERR";

interface LogEntry {
  id: string;
  ts: string;
  level: Exclude<LogLevel, "ALL">;
  stage: string;
  message: string;
}

const LOG_STREAM: LogEntry[] = [
  { id: "l1", ts: "14:21:02.104", level: "INFO", stage: "clone", message: "Fetched main@8f2c19a in 412ms" },
  { id: "l2", ts: "14:21:04.882", level: "INFO", stage: "install", message: "Restored 642 cached npm packages from lockfile" },
  { id: "l3", ts: "14:21:11.019", level: "WARN", stage: "lint", message: "Deprecated prop `legacyMode` referenced in billing-card.tsx" },
  { id: "l4", ts: "14:21:18.431", level: "INFO", stage: "build", message: "Compiled 48 edge routes + 12 static pages (1.42 MB gzip)" },
  { id: "l5", ts: "14:21:20.774", level: "ERR", stage: "smoke", message: "Healthcheck /api/ready returned 503 on iad1 (retrying 1/3)" },
  { id: "l6", ts: "14:21:23.005", level: "INFO", stage: "smoke", message: "Healthcheck /api/ready returned 200 OK across 14 edge regions" },
  { id: "l7", ts: "14:21:24.190", level: "INFO", stage: "promote", message: "Switched production alias v2.18.4 -> live" },
];

export function DeploymentLogsBlock({
  variant = "Live",
  className = "",
}: DeploymentLogsBlockProps) {
  const [level, setLevel] = useState<LogLevel>("ALL");
  const [search, setSearch] = useState("");
  const [streaming, setStreaming] = useState(variant === "Live");
  const [copied, setCopied] = useState(false);

  const visibleLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LOG_STREAM.filter((entry) => {
      const levelOk = level === "ALL" || entry.level === level;
      const queryOk =
        !q ||
        entry.message.toLowerCase().includes(q) ||
        entry.stage.toLowerCase().includes(q);
      return levelOk && queryOk;
    });
  }, [level, search]);

  const copyLogs = () => {
    const payload = visibleLogs
      .map((l) => `[${l.ts}] [${l.level}] (${l.stage}) ${l.message}`)
      .join("\n");
    navigator.clipboard?.writeText(payload).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={`w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 text-zinc-100 shadow-sm dark:border-zinc-800 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/70 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <Terminal className="h-4 w-4 text-emerald-400" />
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span>deploy-prod-8f2c19a</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Promoted
              </span>
            </div>
            <p className="text-[11px] text-zinc-400">22.1s total · 14 edge regions</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStreaming((s) => !s)}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-200 hover:bg-zinc-800"
          >
            {streaming ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {streaming ? "Pause" : "Resume"}
          </button>
          <button
            type="button"
            onClick={copyLogs}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-200 hover:bg-zinc-800"
          >
            <Copy className="h-3 w-3" />
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 px-4 py-2">
        <div className="flex items-center gap-1">
          {(["ALL", "INFO", "WARN", "ERR"] as LogLevel[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLevel(item)}
              className={`rounded-md px-2 py-1 text-[11px] font-medium transition ${
                level === item
                  ? "bg-zinc-100 text-zinc-950"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter stage or message..."
            className="h-7 w-48 rounded-md border border-zinc-800 bg-zinc-900 pl-8 pr-2 text-[11px] text-zinc-200 outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      <div className="max-h-72 space-y-1 overflow-y-auto p-3 font-mono text-[11px]">
        {visibleLogs.map((entry) => (
          <div
            key={entry.id}
            className={`flex items-start gap-2.5 rounded-lg px-2 py-1 ${
              entry.level === "ERR"
                ? "bg-rose-500/10 text-rose-200"
                : entry.level === "WARN"
                ? "bg-amber-500/10 text-amber-200"
                : "text-zinc-300 hover:bg-zinc-900"
            }`}
          >
            <span className="shrink-0 text-zinc-500">{entry.ts}</span>
            <span
              className={`w-10 shrink-0 font-semibold ${
                entry.level === "ERR"
                  ? "text-rose-400"
                  : entry.level === "WARN"
                  ? "text-amber-400"
                  : "text-emerald-400"
              }`}
            >
              {entry.level}
            </span>
            <span className="w-16 shrink-0 text-zinc-400">[{entry.stage}]</span>
            <span className="flex-1 break-words">{entry.message}</span>
          </div>
        ))}
        {visibleLogs.length === 0 && (
          <div className="flex items-center gap-2 py-6 text-center text-zinc-500 justify-center">
            <AlertTriangle className="h-3.5 w-3.5" />
            No log lines match the current filter.
          </div>
        )}
      </div>
    </div>
  );
}
