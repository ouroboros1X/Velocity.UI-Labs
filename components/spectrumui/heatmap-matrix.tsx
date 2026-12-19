"use client";

import React, { useState } from "react";

export interface HeatmapMatrixProps {
  weeks?: number;
  className?: string;
}

export function HeatmapMatrix({ weeks = 12, className = "" }: HeatmapMatrixProps) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const [selected, setSelected] = useState<{ w: number; d: number; count: number } | null>(null);

  const levelFor = (w: number, d: number) => ((w * 7 + d * 3) % 5);
  const tone = (lvl: number) =>
    lvl === 0
      ? "bg-zinc-100 dark:bg-zinc-900"
      : lvl === 1
        ? "bg-emerald-200 dark:bg-emerald-950"
        : lvl === 2
          ? "bg-emerald-400 dark:bg-emerald-800"
          : lvl === 3
            ? "bg-emerald-500 dark:bg-emerald-600"
            : "bg-emerald-600 dark:bg-emerald-400";

  return (
    <div className={`inline-flex flex-col gap-2.5 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between gap-4">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Release Activity</span>
        <span className="font-mono text-[11px] text-zinc-500">
          {selected ? `W${selected.w + 1} ${days[selected.d]}: ${selected.count} events` : "Hover cell"}
        </span>
      </div>

      <div className="flex gap-1">
        {Array.from({ length: weeks }).map((_, w) => (
          <div key={w} className="flex flex-col gap-1">
            {days.map((__, d) => {
              const lvl = levelFor(w, d);
              return (
                <button
                  key={d}
                  type="button"
                  onMouseEnter={() => setSelected({ w, d, count: lvl * 4 })}
                  aria-label={`Week ${w + 1} ${days[d]}: ${lvl * 4} events`}
                  className={`h-3.5 w-3.5 rounded-[3px] transition-transform hover:scale-125 focus:outline-none ${tone(lvl)}`}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
