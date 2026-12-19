"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface SplitActionButtonProps {
  options?: string[];
  className?: string;
}

const DEFAULT_ACTIONS = ["Create merge commit", "Squash and merge", "Rebase and merge"];

export function SplitActionButton({
  options = DEFAULT_ACTIONS,
  className = "",
}: SplitActionButtonProps) {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const [runs, setRuns] = useState(0);

  return (
    <div className={`relative inline-flex flex-col items-start text-xs ${className}`}>
      <div className="inline-flex overflow-hidden rounded-xl border border-indigo-600 bg-indigo-600 text-white shadow-sm">
        <button
          type="button"
          onClick={() => setRuns((r) => r + 1)}
          className="px-3.5 py-2 font-semibold hover:bg-indigo-500"
        >
          {options[selected]} {runs > 0 ? `(${runs})` : ""}
        </button>
        <button
          type="button"
          aria-label="Choose merge strategy"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="border-l border-indigo-500 px-2.5 py-2 hover:bg-indigo-500"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>

      {open && (
        <div className="mt-1.5 w-52 overflow-hidden rounded-xl border border-zinc-200 bg-white p-1 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
          {options.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                setSelected(idx);
                setOpen(false);
              }}
              className={`block w-full rounded-lg px-2.5 py-1.5 text-left transition ${
                selected === idx
                  ? "bg-indigo-500/10 font-semibold text-indigo-600 dark:text-indigo-400"
                  : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
