"use client";

import React, { useState } from "react";
import { FlaskConical, Trophy } from "lucide-react";

export type ExperimentAbResultsBlockVariant = "Comparison" | "Compact";

export interface ExperimentAbResultsBlockProps {
  variant?: ExperimentAbResultsBlockVariant;
  className?: string;
}

export function ExperimentAbResultsBlock({
  variant = "Comparison",
  className = "",
}: ExperimentAbResultsBlockProps) {
  const [winnerPromoted, setWinnerPromoted] = useState(false);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <FlaskConical className="h-4 w-4 text-emerald-500" />
          <span>Checkout CTA A/B Experiment ({variant})</span>
        </div>
        <button
          type="button"
          onClick={() => setWinnerPromoted((w) => !w)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
        >
          <Trophy className="h-3.5 w-3.5" />
          {winnerPromoted ? "Variant B Promoted (100%)" : "Promote Variant B"}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="text-xs font-semibold text-zinc-500">Control (A)</div>
          <div className="mt-1 text-2xl font-bold tabular-nums">4.2%</div>
          <div className="mt-2 h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div className="h-full rounded-full bg-zinc-500" style={{ width: "42%" }} />
          </div>
          <div className="mt-2 text-[11px] text-zinc-500">12,400 sessions · 521 conversions</div>
        </div>

        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <span>Variant B</span>
            <span>+38% lift · 99.1% conf</span>
          </div>
          <div className="mt-1 text-2xl font-bold tabular-nums">5.8%</div>
          <div className="mt-2 h-2 w-full rounded-full bg-emerald-500/20">
            <div className="h-full rounded-full bg-emerald-500" style={{ width: "58%" }} />
          </div>
          <div className="mt-2 text-[11px] text-zinc-500">12,450 sessions · 722 conversions</div>
        </div>
      </div>
    </div>
  );
}
