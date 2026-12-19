"use client";

import React, { useEffect, useState } from "react";

export interface CountUpStatProps {
  end?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CountUpStat({
  end = 99.98,
  decimals = 2,
  prefix = "",
  suffix = "%",
  className = "",
}: CountUpStatProps) {
  const [val, setVal] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 850);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(end * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, run]);

  return (
    <div className={`inline-flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <div>
        <div className="text-[11px] text-zinc-500">Uptime SLA</div>
        <div className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
          {prefix}
          {val.toFixed(decimals)}
          {suffix}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setRun((r) => r + 1)}
        className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium dark:border-zinc-800"
      >
        Replay
      </button>
    </div>
  );
}
