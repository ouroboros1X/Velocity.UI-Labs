"use client";

import React, { useState } from "react";

export interface AnimatedCircularProgressProps {
  defaultValue?: number;
  className?: string;
}

export function AnimatedCircularProgress({
  defaultValue = 74,
  className = "",
}: AnimatedCircularProgressProps) {
  const [value, setValue] = useState(defaultValue);
  const r = 42;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - value / 100);
  const stroke = value >= 80 ? "#10b981" : value >= 40 ? "#6366f1" : "#f59e0b";

  return (
    <div className={`inline-flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="8" className="text-zinc-100 dark:text-zinc-900" />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={stroke}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <span className="absolute font-mono text-base font-bold text-zinc-900 dark:text-zinc-100">{value}%</span>
      </div>

      <div className="flex flex-col gap-1.5">
        <button
          type="button"
          onClick={() => setValue((v) => Math.min(100, v + 10))}
          className="rounded-lg border border-zinc-200 px-2.5 py-1 font-medium hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          +10%
        </button>
        <button
          type="button"
          onClick={() => setValue((v) => Math.max(0, v - 10))}
          className="rounded-lg border border-zinc-200 px-2.5 py-1 font-medium hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          -10%
        </button>
      </div>
    </div>
  );
}
