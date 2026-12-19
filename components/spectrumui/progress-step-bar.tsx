"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

export interface ProgressStepBarProps {
  className?: string;
}

const STEPS = ["Details", "Permissions", "Review", "Publish"];

export function ProgressStepBar({ className = "" }: ProgressStepBarProps) {
  const [current, setCurrent] = useState(1);

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        {STEPS.map((label, idx) => {
          const done = idx < current;
          const active = idx === current;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setCurrent(idx)}
              className="flex flex-1 flex-col items-center gap-1.5"
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[11px] font-bold transition ${
                  done
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : active
                    ? "border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-400"
                    : "border-zinc-200 text-zinc-400 dark:border-zinc-800"
                }`}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
              </span>
              <span className={active ? "font-semibold" : "text-zinc-500"}>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
