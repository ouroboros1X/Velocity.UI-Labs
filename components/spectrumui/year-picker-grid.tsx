"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface YearPickerGridProps {
  defaultYear?: number;
  className?: string;
}

export function YearPickerGrid({ defaultYear = 2026, className = "" }: YearPickerGridProps) {
  const [decadeStart, setDecadeStart] = useState(2020);
  const [selected, setSelected] = useState(defaultYear);

  const years = Array.from({ length: 12 }, (_, i) => decadeStart - 1 + i);

  return (
    <div className={`w-64 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous decade"
          onClick={() => setDecadeStart((d) => d - 10)}
          className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
          {decadeStart} – {decadeStart + 9}
        </span>
        <button
          type="button"
          aria-label="Next decade"
          onClick={() => setDecadeStart((d) => d + 10)}
          className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {years.map((y) => {
          const outOfDecade = y < decadeStart || y > decadeStart + 9;
          return (
            <button
              key={y}
              type="button"
              onClick={() => setSelected(y)}
              className={`rounded-lg py-1.5 font-mono font-medium transition ${
                selected === y
                  ? "bg-indigo-600 text-white"
                  : outOfDecade
                    ? "text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                    : "text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-900"
              }`}
            >
              {y}
            </button>
          );
        })}
      </div>
    </div>
  );
}
