"use client";

import React, { useState } from "react";
import { ShieldAlert } from "lucide-react";

export type RealtimeErrorBudgetBlockVariant = "SLO" | "Compact";

export interface RealtimeErrorBudgetBlockProps {
  variant?: RealtimeErrorBudgetBlockVariant;
  className?: string;
}

export function RealtimeErrorBudgetBlock({
  variant = "SLO",
  className = "",
}: RealtimeErrorBudgetBlockProps) {
  const [remainingPct, setRemainingPct] = useState(82);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <ShieldAlert className="h-4 w-4 text-emerald-500" />
          99.95% Error Budget ({variant})
        </span>
        <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
          {remainingPct}% left
        </span>
      </div>

      <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className={`h-full rounded-full transition-all ${
            remainingPct < 30 ? "bg-rose-500" : remainingPct < 60 ? "bg-amber-500" : "bg-emerald-500"
          }`}
          style={{ width: `${remainingPct}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-zinc-500">Simulate incident burn:</span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setRemainingPct((p) => Math.max(5, p - 20))}
            className="rounded-lg border border-zinc-200 px-2.5 py-1 dark:border-zinc-800"
          >
            -20% Burn
          </button>
          <button
            type="button"
            onClick={() => setRemainingPct(100)}
            className="rounded-lg border border-zinc-200 px-2.5 py-1 dark:border-zinc-800"
          >
            Reset Month
          </button>
        </div>
      </div>
    </div>
  );
}
