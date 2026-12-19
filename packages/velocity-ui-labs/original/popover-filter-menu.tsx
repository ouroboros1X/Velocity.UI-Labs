"use client";

import React, { useState } from "react";
import { Check, SlidersHorizontal } from "lucide-react";

export interface PopoverFilterMenuProps {
  className?: string;
}

const OPTIONS = ["Active", "Pending Review", "Archived"] as const;

export function PopoverFilterMenu({ className = "" }: PopoverFilterMenuProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>(["Active"]);

  const toggle = (opt: string) => {
    setSelected((prev) => (prev.includes(opt) ? prev.filter((x) => x !== opt) : [...prev, opt]));
  };

  return (
    <div className={`relative inline-block text-xs ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 font-medium text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
      >
        <SlidersHorizontal className="h-3.5 w-3.5 text-indigo-500" />
        <span>Filters</span>
        <span className="rounded-full bg-indigo-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
          {selected.length}
        </span>
      </button>

      {open && (
        <div className="mt-2 w-48 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
          {OPTIONS.map((opt) => {
            const on = selected.includes(opt);
            return (
              <button
                key={opt}
                type="button"
                onClick={() => toggle(opt)}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <span>{opt}</span>
                {on && <Check className="h-3.5 w-3.5 text-indigo-500" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
