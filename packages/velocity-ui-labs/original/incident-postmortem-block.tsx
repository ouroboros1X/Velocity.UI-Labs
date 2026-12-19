"use client";

import React, { useState } from "react";
import { AlertOctagon, CheckCircle2, Circle } from "lucide-react";

export type IncidentPostmortemBlockVariant = "Full" | "Summary";

export interface IncidentPostmortemBlockProps {
  variant?: IncidentPostmortemBlockVariant;
  className?: string;
}

const ACTION_ITEMS = [
  { id: "a1", text: "Add circuit breaker around iad1 Redis connection pool", owner: "Platform" },
  { id: "a2", text: "Lower p99 latency alert threshold from 900ms to 450ms", owner: "SRE" },
  { id: "a3", text: "Publish regional failover runbook to incident portal", owner: "Ops" },
];

export function IncidentPostmortemBlock({
  variant = "Full",
  className = "",
}: IncidentPostmortemBlockProps) {
  const [completed, setCompleted] = useState<string[]>(["a1"]);

  const toggleItem = (id: string) => {
    setCompleted((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3.5 dark:border-zinc-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
            <AlertOctagon className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">INC-412: Edge Cache Timeout</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Resolved in 14m · Root cause: stale TLS session ticket rotation
            </p>
          </div>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
          Mitigated
        </span>
      </div>

      {variant === "Full" && (
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <div className="rounded-xl bg-zinc-50 p-3 text-xs dark:bg-zinc-900">
            <div className="text-[10px] uppercase text-zinc-400">Detected</div>
            <div className="mt-0.5 font-mono font-semibold">14:02 UTC</div>
          </div>
          <div className="rounded-xl bg-zinc-50 p-3 text-xs dark:bg-zinc-900">
            <div className="text-[10px] uppercase text-zinc-400">Mitigated</div>
            <div className="mt-0.5 font-mono font-semibold">14:16 UTC</div>
          </div>
          <div className="rounded-xl bg-zinc-50 p-3 text-xs dark:bg-zinc-900">
            <div className="text-[10px] uppercase text-zinc-400">Impact</div>
            <div className="mt-0.5 font-semibold">0.4% of requests</div>
          </div>
        </div>
      )}

      <div className="mt-4 space-y-2">
        <div className="text-xs font-semibold">
          Follow-up Action Items ({completed.length}/{ACTION_ITEMS.length})
        </div>
        {ACTION_ITEMS.map((item) => {
          const done = completed.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-zinc-200 px-3 py-2.5 text-left text-xs transition hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900/60"
            >
              <span className="flex items-center gap-2">
                {done ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Circle className="h-4 w-4 text-zinc-400" />
                )}
                <span className={done ? "text-zinc-400 line-through" : ""}>{item.text}</span>
              </span>
              <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
                {item.owner}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
