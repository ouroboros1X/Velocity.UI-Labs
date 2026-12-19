"use client";

import React, { useState } from "react";

export interface SparklineStatTileProps {
  className?: string;
}

const SERIES = {
  "7D": { total: "$14,280", delta: "+12.4%", points: [18, 22, 19, 27, 25, 31, 36] },
  "30D": { total: "$58,920", delta: "+19.8%", points: [14, 16, 21, 24, 29, 33, 40] },
  "90D": { total: "$164,500", delta: "+31.2%", points: [10, 14, 18, 22, 27, 35, 42] },
} as const;

type WindowKey = keyof typeof SERIES;

export function SparklineStatTile({ className = "" }: SparklineStatTileProps) {
  const [win, setWin] = useState<WindowKey>("30D");
  const active = SERIES[win];
  const max = Math.max(...active.points);
  const pts = active.points
    .map((v, i) => `${((i / (active.points.length - 1)) * 180).toFixed(1)},${(44 - (v / max) * 34).toFixed(1)}`)
    .join(" ");

  return (
    <div
      className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="text-zinc-500">Net Revenue</span>
        <div className="flex gap-1">
          {(Object.keys(SERIES) as WindowKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setWin(k)}
              className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                win === k
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-1.5 flex items-baseline gap-2">
        <span className="text-xl font-bold tabular-nums">{active.total}</span>
        <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
          {active.delta}
        </span>
      </div>

      <svg viewBox="0 0 180 48" className="mt-3 h-12 w-full overflow-visible">
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-emerald-500"
          points={pts}
        />
      </svg>
    </div>
  );
}
