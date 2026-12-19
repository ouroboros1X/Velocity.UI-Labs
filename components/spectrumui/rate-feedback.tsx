"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";

export interface RateFeedbackProps {
  max?: number;
  defaultValue?: number;
  className?: string;
}

const LABELS = ["Poor", "Fair", "Good", "Great", "Excellent"];

export function RateFeedback({ max = 5, defaultValue = 4, className = "" }: RateFeedbackProps) {
  const [value, setValue] = useState(defaultValue);
  const [hover, setHover] = useState<number | null>(null);
  const shown = hover ?? value;

  return (
    <div className={`inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center gap-1" onMouseLeave={() => setHover(null)}>
        {Array.from({ length: max }).map((_, idx) => {
          const n = idx + 1;
          const active = n <= shown;
          return (
            <button
              key={n}
              type="button"
              aria-label={`Rate ${n} of ${max}`}
              onMouseEnter={() => setHover(n)}
              onClick={() => setValue(n === value ? 0 : n)}
              className="p-0.5 transition-transform hover:scale-110 focus:outline-none"
            >
              <Star
                className={`h-4 w-4 ${
                  active ? "fill-amber-400 text-amber-400" : "text-zinc-300 dark:text-zinc-700"
                }`}
              />
            </button>
          );
        })}
      </div>
      <span className="min-w-[64px] font-medium text-zinc-600 dark:text-zinc-400">
        {shown > 0 ? LABELS[shown - 1] ?? `${shown}/${max}` : "Unrated"}
      </span>
    </div>
  );
}
