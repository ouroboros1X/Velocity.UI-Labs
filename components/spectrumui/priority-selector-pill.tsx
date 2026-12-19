"use client";

import React, { useState } from "react";
import { Signal } from "lucide-react";

export interface PrioritySelectorPillProps {
  className?: string;
}

const LEVELS = [
  { label: "Urgent", color: "text-rose-500" },
  { label: "High", color: "text-amber-500" },
  { label: "Medium", color: "text-sky-500" },
  { label: "Low", color: "text-zinc-400" },
] as const;

export function PrioritySelectorPill({ className = "" }: PrioritySelectorPillProps) {
  const [idx, setIdx] = useState(1);
  const current = LEVELS[idx];

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <Signal className={`h-3.5 w-3.5 ${current.color}`} />
      <div className="flex gap-1">
        {LEVELS.map((lvl, i) => (
          <button
            key={lvl.label}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
              idx === i
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                : "text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            }`}
          >
            {lvl.label}
          </button>
        ))}
      </div>
    </div>
  );
}
