"use client";

import React, { useState } from "react";
import { TrendingUp } from "lucide-react";

export type AnalyticsKpiSparkgridBlockVariant = "24h" | "7d";

export interface AnalyticsKpiSparkgridBlockProps {
  variant?: AnalyticsKpiSparkgridBlockVariant;
  className?: string;
}

const DATA = {
  "24h": [
    { label: "Active Orgs", value: "1,420", delta: "+4.2%" },
    { label: "API Requests", value: "2.8M", delta: "+11.8%" },
    { label: "Error Rate", value: "0.04%", delta: "-0.01%" },
  ],
  "7d": [
    { label: "Active Orgs", value: "4,910", delta: "+9.1%" },
    { label: "API Requests", value: "18.4M", delta: "+16.4%" },
    { label: "Error Rate", value: "0.05%", delta: "-0.02%" },
  ],
} as const;

export function AnalyticsKpiSparkgridBlock({
  variant = "24h",
  className = "",
}: AnalyticsKpiSparkgridBlockProps) {
  const [window, setWindow] = useState<"24h" | "7d">(variant);
  const cards = DATA[window];

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-4">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <TrendingUp className="h-4 w-4 text-emerald-500" />
          Telemetry Overview
        </span>
        <div className="flex gap-1 rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-900">
          {(["24h", "7d"] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWindow(w)}
              className={`rounded px-2.5 py-1 text-[11px] font-medium ${
                window === w
                  ? "bg-white text-zinc-900 shadow-2xs dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500"
              }`}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="text-[11px] text-zinc-500">{c.label}</div>
            <div className="mt-1 text-xl font-bold tabular-nums">{c.value}</div>
            <div className="mt-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
              {c.delta}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
