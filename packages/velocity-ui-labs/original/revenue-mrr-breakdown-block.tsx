"use client";

import React, { useState } from "react";
import { TrendingUp } from "lucide-react";

export type RevenueMrrBreakdownBlockVariant = "Waterfall" | "Compact";

export interface RevenueMrrBreakdownBlockProps {
  variant?: RevenueMrrBreakdownBlockVariant;
  className?: string;
}

const DATA = {
  "30d": [
    { label: "New MRR", amount: "+$18,400", pct: 72, color: "bg-emerald-500" },
    { label: "Expansion", amount: "+$9,200", pct: 44, color: "bg-sky-500" },
    { label: "Contraction", amount: "-$2,100", pct: 14, color: "bg-amber-500" },
    { label: "Churn", amount: "-$1,800", pct: 12, color: "bg-rose-500" },
  ],
  "90d": [
    { label: "New MRR", amount: "+$52,900", pct: 84, color: "bg-emerald-500" },
    { label: "Expansion", amount: "+$26,100", pct: 56, color: "bg-sky-500" },
    { label: "Contraction", amount: "-$5,400", pct: 18, color: "bg-amber-500" },
    { label: "Churn", amount: "-$4,900", pct: 16, color: "bg-rose-500" },
  ],
} as const;

export function RevenueMrrBreakdownBlock({
  variant = "Waterfall",
  className = "",
}: RevenueMrrBreakdownBlockProps) {
  const [window, setWindow] = useState<"30d" | "90d">("30d");
  const rows = DATA[window];

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-4">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <TrendingUp className="h-4 w-4 text-emerald-500" />
          <span>MRR Movement ({variant})</span>
        </div>
        <div className="flex gap-1 rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-900">
          {(["30d", "90d"] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setWindow(w)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium ${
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

      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex justify-between text-xs">
              <span className="font-medium">{r.label}</span>
              <span className="font-mono font-semibold tabular-nums">{r.amount}</span>
            </div>
            <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className={`h-full rounded-full ${r.color}`} style={{ width: `${r.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
