"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

export interface NumberFormatterInputProps {
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  className?: string;
}

export function NumberFormatterInput({
  defaultValue = 1250,
  min = 0,
  max = 50000,
  step = 50,
  prefix = "$",
  className = "",
}: NumberFormatterInputProps) {
  const [value, setValue] = useState(defaultValue);
  const clamp = (n: number) => Math.min(max, Math.max(min, n));

  return (
    <div className={`inline-flex flex-col gap-1.5 rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <span className="font-medium text-zinc-700 dark:text-zinc-300">Monthly Budget</span>
      <div className="inline-flex items-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
        <button
          type="button"
          aria-label="Decrease"
          onClick={() => setValue((v) => clamp(v - step))}
          className="px-2.5 py-2 text-zinc-600 hover:bg-zinc-200/60 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <div className="min-w-[110px] px-3 py-1.5 text-center font-mono text-sm font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
          {prefix}
          {value.toLocaleString()}
        </div>
        <button
          type="button"
          aria-label="Increase"
          onClick={() => setValue((v) => clamp(v + step))}
          className="px-2.5 py-2 text-zinc-600 hover:bg-zinc-200/60 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
