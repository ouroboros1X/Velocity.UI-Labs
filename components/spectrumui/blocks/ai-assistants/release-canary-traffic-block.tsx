"use client";

import React, { useState } from "react";
import { GitBranch, RotateCcw } from "lucide-react";

export type ReleaseCanaryTrafficBlockVariant = "Splitter" | "Compact";

export interface ReleaseCanaryTrafficBlockProps {
  variant?: ReleaseCanaryTrafficBlockVariant;
  className?: string;
}

export function ReleaseCanaryTrafficBlock({
  variant = "Splitter",
  className = "",
}: ReleaseCanaryTrafficBlockProps) {
  const [canaryPct, setCanaryPct] = useState(15);

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white p-5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-3.5">
        <span className="inline-flex items-center gap-2 text-sm font-semibold">
          <GitBranch className="h-4 w-4 text-amber-500" />
          Canary Traffic Split ({variant})
        </span>
        <button
          type="button"
          onClick={() => setCanaryPct(0)}
          className="inline-flex items-center gap-1 rounded-lg border border-rose-300 px-2.5 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-500/10 dark:border-rose-900 dark:text-rose-400"
        >
          <RotateCcw className="h-3 w-3" />
          Rollback (0%)
        </button>
      </div>

      <div className="flex h-3 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="bg-emerald-500 transition-all" style={{ width: `${100 - canaryPct}%` }} />
        <div className="bg-amber-500 transition-all" style={{ width: `${canaryPct}%` }} />
      </div>

      <div className="mt-2 flex justify-between font-mono text-[11px]">
        <span>Stable v2.21 ({100 - canaryPct}%)</span>
        <span>Canary v2.22 ({canaryPct}%)</span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={canaryPct}
        onChange={(e) => setCanaryPct(Number(e.target.value))}
        className="mt-3 w-full accent-amber-500"
      />
    </div>
  );
}
