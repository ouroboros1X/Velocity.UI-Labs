"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export interface MonthPickerGridProps {
  defaultYear?: number;
  defaultMonth?: number;
  className?: string;
}

export function MonthPickerGrid({
  defaultYear = 2026,
  defaultMonth = 11,
  className = "",
}: MonthPickerGridProps) {
  const [year, setYear] = useState(defaultYear);
  const [month, setMonth] = useState(defaultMonth);

  return (
    <div className={`w-64 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous year"
          onClick={() => setYear((y) => y - 1)}
          className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
          {MONTHS[month]} {year}
        </span>
        <button
          type="button"
          aria-label="Next year"
          onClick={() => setYear((y) => y + 1)}
          className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {MONTHS.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setMonth(idx)}
            className={`rounded-lg py-1.5 font-medium transition ${
              month === idx
                ? "bg-indigo-600 text-white"
                : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
