"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

export interface NumberCounterTickerProps {
  className?: string;
}

export function NumberCounterTicker({ className = "" }: NumberCounterTickerProps) {
  const target = 12840;
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (val >= target) return;
    const step = Math.max(120, Math.ceil((target - val) / 8));
    const id = setTimeout(() => setVal((v) => Math.min(target, v + step)), 30);
    return () => clearTimeout(id);
  }, [val]);

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div>
        <div className="text-[10px] uppercase tracking-wider text-zinc-400">Weekly Installs</div>
        <div className="font-mono text-lg font-bold tabular-nums">{val.toLocaleString()}</div>
      </div>
      <button
        type="button"
        onClick={() => setVal(0)}
        aria-label="Replay counter"
        className="rounded-lg border border-zinc-200 p-1.5 text-zinc-500 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
      >
        <RotateCcw className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
