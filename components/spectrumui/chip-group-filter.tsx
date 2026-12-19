"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

export interface ChipGroupFilterProps {
  options?: string[];
  className?: string;
}

const DEFAULT_CHIPS = ["Buttons", "Cards", "Charts", "Overlays", "Navigation", "Forms"];

export function ChipGroupFilter({ options = DEFAULT_CHIPS, className = "" }: ChipGroupFilterProps) {
  const [selected, setSelected] = useState<string[]>(["Buttons", "Charts"]);

  const toggle = (item: string) =>
    setSelected((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));

  return (
    <div className={`w-full max-w-sm space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Filter Categories</span>
        <span className="font-mono text-[11px] text-zinc-500">{selected.length} selected</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => {
          const active = selected.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => toggle(opt)}
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-medium transition ${
                active
                  ? "border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                  : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              {active && <Check className="h-3 w-3" />}
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
