"use client";

import React, { useState } from "react";

export interface SplitPaneResizerProps {
  className?: string;
}

export function SplitPaneResizer({ className = "" }: SplitPaneResizerProps) {
  const [leftPct, setLeftPct] = useState(40);

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-2.5">
        <span className="font-semibold">Split Pane Ratio</span>
        <span className="font-mono text-[11px] text-zinc-500">
          {leftPct}% / {100 - leftPct}%
        </span>
      </div>

      <div className="flex h-20 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        <div
          className="flex items-center justify-center bg-indigo-500/15 font-mono font-semibold text-indigo-600 dark:text-indigo-300"
          style={{ width: `${leftPct}%` }}
        >
          Sidebar
        </div>
        <div className="w-1 bg-zinc-300 dark:bg-zinc-700" />
        <div className="flex flex-1 items-center justify-center bg-zinc-50 font-mono dark:bg-zinc-900">
          Canvas
        </div>
      </div>

      <input
        type="range"
        min={20}
        max={80}
        step={5}
        value={leftPct}
        onChange={(e) => setLeftPct(Number(e.target.value))}
        className="mt-3 w-full accent-indigo-500"
      />
    </div>
  );
}
