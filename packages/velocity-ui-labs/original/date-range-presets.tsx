"use client";

import React, { useState } from "react";
import { Calendar } from "lucide-react";

export interface DateRangePresetsProps {
  className?: string;
}

const RANGES = [
  { key: "Today", span: "Dec 18, 2026" },
  { key: "7D", span: "Dec 12 – Dec 18, 2026" },
  { key: "30D", span: "Nov 19 – Dec 18, 2026" },
  { key: "90D", span: "Sep 20 – Dec 18, 2026" },
  { key: "YTD", span: "Jan 01 – Dec 18, 2026" },
] as const;

export function DateRangePresets({ className = "" }: DateRangePresetsProps) {
  const [selected, setSelected] = useState<(typeof RANGES)[number]>(RANGES[2]);

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <Calendar className="h-3.5 w-3.5 text-indigo-500" />
      <div className="flex gap-1">
        {RANGES.map((r) => (
          <button
            key={r.key}
            type="button"
            onClick={() => setSelected(r)}
            className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
              selected.key === r.key
                ? "bg-indigo-600 text-white"
                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            {r.key}
          </button>
        ))}
      </div>
      <span className="text-[11px] text-zinc-500 dark:text-zinc-400">{selected.span}</span>
    </div>
  );
}
