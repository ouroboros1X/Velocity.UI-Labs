"use client";

import React, { useState } from "react";
import { Filter } from "lucide-react";

export type FunnelConversionChartBlockVariant = "Stages" | "Compact";

export interface FunnelConversionChartBlockProps {
  variant?: FunnelConversionChartBlockVariant;
  className?: string;
}

const STAGES = [
  { name: "Visited Landing", count: "24,800", pct: 100 },
  { name: "Started Signup", count: "8,920", pct: 36 },
  { name: "Installed CLI", count: "4,460", pct: 18 },
  { name: "Converted to Pro", count: "1,488", pct: 6 },
];

export function FunnelConversionChartBlock({
  variant = "Stages",
  className = "",
}: FunnelConversionChartBlockProps) {
  const [active, setActive] = useState(STAGES[0].name);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-4">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <Filter className="h-4 w-4 text-indigo-500" />
          Activation Funnel ({variant})
        </span>
        <span className="font-mono text-zinc-500">6.0% overall</span>
      </div>

      <div className="space-y-2.5">
        {STAGES.map((s) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setActive(s.name)}
            className={`block w-full rounded-xl border p-2.5 text-left transition ${
              active === s.name
                ? "border-indigo-500 bg-indigo-500/10"
                : "border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <div className="flex justify-between">
              <span className="font-semibold">{s.name}</span>
              <span className="font-mono">
                {s.count} ({s.pct}%)
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className="h-full rounded-full bg-indigo-500" style={{ width: `${s.pct}%` }} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
