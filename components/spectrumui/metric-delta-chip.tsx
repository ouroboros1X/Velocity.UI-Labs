"use client";

import React, { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export interface MetricDeltaChipProps {
  className?: string;
}

const BASELINES = [
  { label: "vs yesterday", delta: "+14.2%", up: true },
  { label: "vs last week", delta: "+28.6%", up: true },
  { label: "vs last month", delta: "-3.1%", up: false },
] as const;

export function MetricDeltaChip({ className = "" }: MetricDeltaChipProps) {
  const [idx, setIdx] = useState(0);
  const current = BASELINES[idx];

  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % BASELINES.length)}
      className={`inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900 ${className}`}
    >
      <span
        className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-mono font-semibold ${
          current.up
            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
            : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
        }`}
      >
        {current.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
        {current.delta}
      </span>
      <span className="text-zinc-500 dark:text-zinc-400">{current.label}</span>
    </button>
  );
}
