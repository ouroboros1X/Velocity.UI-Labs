"use client";

import React from "react";

export interface StatsRowBandProps {
  className?: string;
}

const STATS = [
  { label: "Components", value: "643+", note: "Across 10 ecosystems" },
  { label: "Blocks", value: "268+", note: "Interactive layouts" },
  { label: "Type Errors", value: "0", note: "Strict tsc verified" },
];

export function StatsRowBand({ className = "" }: StatsRowBandProps) {
  return (
    <dl className={`grid w-full max-w-lg grid-cols-1 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white text-xs shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      {STATS.map((s) => (
        <div key={s.label} className="p-4">
          <dt className="text-zinc-500">{s.label}</dt>
          <dd className="mt-1 font-mono text-xl font-bold text-zinc-950 dark:text-zinc-50">{s.value}</dd>
          <div className="mt-0.5 text-[11px] text-zinc-400">{s.note}</div>
        </div>
      ))}
    </dl>
  );
}
