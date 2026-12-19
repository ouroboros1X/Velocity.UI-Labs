"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface StepperDotsMobileProps {
  steps?: number;
  className?: string;
}

export function StepperDotsMobile({ steps = 5, className = "" }: StepperDotsMobileProps) {
  const [active, setActive] = useState(1);

  return (
    <div className={`inline-flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <button
        type="button"
        disabled={active === 0}
        onClick={() => setActive((a) => Math.max(0, a - 1))}
        className="inline-flex items-center gap-1 font-medium text-zinc-700 disabled:opacity-40 dark:text-zinc-300"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
        Back
      </button>

      <div className="flex items-center gap-1.5">
        {Array.from({ length: steps }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Go to step ${idx + 1}`}
            onClick={() => setActive(idx)}
            className={`h-2 rounded-full transition-all ${
              active === idx ? "w-5 bg-indigo-600" : "w-2 bg-zinc-300 dark:bg-zinc-700"
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        disabled={active === steps - 1}
        onClick={() => setActive((a) => Math.min(steps - 1, a + 1))}
        className="inline-flex items-center gap-1 font-medium text-zinc-700 disabled:opacity-40 dark:text-zinc-300"
      >
        Next
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
