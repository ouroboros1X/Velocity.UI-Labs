"use client";

import React, { useMemo, useState } from "react";

const EVENTS = [
  { id: "1", actor: "maya@velocity.ui", action: "registry.publish", severity: "info", time: "10:42:11" },
  { id: "2", actor: "ci-bot", action: "typecheck.passed", severity: "info", time: "10:40:03" },
  { id: "3", actor: "aiden@velocity.ui", action: "token.revoked", severity: "warn", time: "10:15:49" },
  { id: "4", actor: "edge-gateway", action: "rate_limit.exceeded", severity: "error", time: "09:58:22" },
];

export function AuditEventsStreamBlock({ variant = "Stream" }: { variant?: string }) {
  const [query, setQuery] = useState("");
  const [sev, setSev] = useState<"all" | "info" | "warn" | "error">("all");

  const filtered = useMemo(
    () =>
      EVENTS.filter(
        (e) =>
          (sev === "all" || e.severity === sev) &&
          (e.actor.includes(query.toLowerCase()) || e.action.includes(query.toLowerCase())),
      ),
    [query, sev],
  );

  return (
    <div className="w-full max-w-xl space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Audit Events ({variant})</span>
        <div className="flex items-center gap-1.5">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search actor or action..."
            className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
          <select
            aria-label="Severity filter"
            value={sev}
            onChange={(e) => setSev(e.target.value as typeof sev)}
            className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <option value="all">All</option>
            <option value="info">Info</option>
            <option value="warn">Warn</option>
            <option value="error">Error</option>
          </select>
        </div>
      </div>

      <div className="divide-y divide-zinc-200 font-mono text-[11px] dark:divide-zinc-800">
        {filtered.map((ev) => (
          <div key={ev.id} className="flex items-center justify-between py-2">
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  ev.severity === "error" ? "bg-rose-500" : ev.severity === "warn" ? "bg-amber-500" : "bg-emerald-500"
                }`}
              />
              <span className="text-zinc-900 dark:text-zinc-100">{ev.action}</span>
              <span className="text-zinc-500">by {ev.actor}</span>
            </div>
            <span className="text-zinc-400">{ev.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Demo({ variant = "Stream" }: { variant?: string }) {
  return <AuditEventsStreamBlock variant={variant} />;
}

export default Demo;
