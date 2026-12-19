"use client";

import React, { useState } from "react";

export interface InteractiveGridPatternProps {
  rows?: number;
  cols?: number;
  className?: string;
}

export function InteractiveGridPattern({
  rows = 6,
  cols = 10,
  className = "",
}: InteractiveGridPatternProps) {
  const [lit, setLit] = useState<Record<string, boolean>>({ "2-4": true, "2-5": true, "3-4": true });
  const size = 24;

  const toggle = (key: string) => {
    setLit((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className={`inline-flex flex-col gap-2 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Interactive Grid</span>
        <button
          type="button"
          onClick={() => setLit({})}
          className="text-[11px] text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
        >
          Clear
        </button>
      </div>

      <svg width={cols * size} height={rows * size} className="max-w-full rounded-lg border border-zinc-200 dark:border-zinc-800">
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((__, c) => {
            const key = `${r}-${c}`;
            const active = Boolean(lit[key]);
            return (
              <rect
                key={key}
                x={c * size}
                y={r * size}
                width={size}
                height={size}
                onMouseEnter={() => setLit((prev) => ({ ...prev, [key]: true }))}
                onClick={() => toggle(key)}
                className={`cursor-pointer stroke-zinc-200 transition-colors duration-300 dark:stroke-zinc-800 ${
                  active ? "fill-indigo-500/35" : "fill-transparent hover:fill-indigo-500/15"
                }`}
              />
            );
          }),
        )}
      </svg>
    </div>
  );
}
