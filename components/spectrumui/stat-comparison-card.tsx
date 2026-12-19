"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export interface StatComparisonCardProps {
  className?: string;
}

export function StatComparisonCard({ className = "" }: StatComparisonCardProps) {
  const [period, setPeriod] = useState<"month" | "quarter">("month");
  const current = period === "month" ? "48,920" : "142,300";
  const previous = period === "month" ? "41,100" : "118,450";

  return (
    <div
      className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-zinc-500">Active Sessions</span>
        <button
          type="button"
          onClick={() => setPeriod((p) => (p === "month" ? "quarter" : "month"))}
          className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium dark:bg-zinc-900"
        >
          {period === "month" ? "This Month" : "This Quarter"}
        </button>
      </div>
      <div className="mt-2 flex items-baseline justify-between">
        <span className="text-2xl font-bold tabular-nums">{current}</span>
        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
          <ArrowUpRight className="h-3 w-3" />
          +19%
        </span>
      </div>
      <div className="mt-1 text-[11px] text-zinc-400">vs {previous} previous {period}</div>
    </div>
  );
}
