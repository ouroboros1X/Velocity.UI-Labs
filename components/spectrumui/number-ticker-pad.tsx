"use client";

import React, { useEffect, useState } from "react";

export interface NumberTickerPadProps {
  target?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export function NumberTickerPad({
  target = 14820,
  prefix = "",
  suffix = "+",
  durationMs = 900,
  className = "",
}: NumberTickerPadProps) {
  const [run, setRun] = useState(0);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setCurrent(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs, run]);

  return (
    <div className={`inline-flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div>
        <div className="text-[11px] text-zinc-500">Monthly Installs</div>
        <div className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-zinc-900 dark:text-zinc-50">
          {prefix}
          {current.toLocaleString()}
          {suffix}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
      >
        Replay
      </button>
    </div>
  );
}
