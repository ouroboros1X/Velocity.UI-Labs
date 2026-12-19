"use client";

import React, { useState } from "react";
import { Activity } from "lucide-react";

export type LatencyPercentileChartBlockVariant = "Regions" | "Compact";

export interface LatencyPercentileChartBlockProps {
  variant?: LatencyPercentileChartBlockVariant;
  className?: string;
}

const REGIONS = {
  iad1: [
    { p: "p50", ms: 14 },
    { p: "p90", ms: 28 },
    { p: "p95", ms: 38 },
    { p: "p99", ms: 72 },
  ],
  fra1: [
    { p: "p50", ms: 21 },
    { p: "p90", ms: 42 },
    { p: "p95", ms: 54 },
    { p: "p99", ms: 96 },
  ],
} as const;

export function LatencyPercentileChartBlock({
  variant = "Regions",
  className = "",
}: LatencyPercentileChartBlockProps) {
  const [region, setRegion] = useState<"iad1" | "fra1">("iad1");
  const rows = REGIONS[region];

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-4">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Activity className="h-4 w-4 text-sky-500" />
          Latency Percentiles ({variant})
        </span>
        <div className="flex gap-1 rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-900">
          {(["iad1", "fra1"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`rounded px-2.5 py-1 font-mono text-[11px] font-medium ${
                region === r
                  ? "bg-white text-zinc-900 shadow-2xs dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {rows.map((r) => (
          <div key={r.p}>
            <div className="flex justify-between font-mono">
              <span>{r.p}</span>
              <span>{r.ms}ms</span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className="h-full rounded-full bg-sky-500" style={{ width: `${Math.min(100, r.ms)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
