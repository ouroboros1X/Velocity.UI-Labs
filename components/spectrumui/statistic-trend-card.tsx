"use client";

import React, { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export interface StatisticTrendCardProps {
  className?: string;
}

const DATA = {
  "7d": { value: "$18,420", delta: "+14.2%", positive: true },
  "30d": { value: "$74,910", delta: "+22.8%", positive: true },
  "90d": { value: "$210,300", delta: "-1.4%", positive: false },
};

export function StatisticTrendCard({ className = "" }: StatisticTrendCardProps) {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("7d");
  const current = DATA[period];

  return (
    <div className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-zinc-500">Net Revenue</span>
        <div className="flex gap-1">
          {(["7d", "30d", "90d"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                period === p ? "bg-zinc-900 text-white dark:bg-indigo-500" : "text-zinc-400 hover:text-zinc-700"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-baseline justify-between">
        <span className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">{current.value}</span>
        <span
          className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
            current.positive
              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
          }`}
        >
          {current.positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {current.delta}
        </span>
      </div>
    </div>
  );
}
