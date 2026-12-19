"use client";

import React, { useEffect, useState } from "react";

export interface StatisticCountdownProps {
  initialSeconds?: number;
  title?: string;
  className?: string;
}

export function StatisticCountdown({
  initialSeconds = 5420,
  title = "Release Window Closes",
  className = "",
}: StatisticCountdownProps) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running || seconds <= 0) return;
    const id = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running, seconds]);

  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");

  return (
    <div className={`inline-flex flex-col gap-2.5 rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <span className="font-medium text-zinc-500 dark:text-zinc-400">{title}</span>
      <div className="font-mono text-2xl font-bold tracking-wider tabular-nums text-zinc-900 dark:text-zinc-50">
        {h}:{m}:{s}
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium dark:border-zinc-800"
        >
          {running ? "Pause" : "Resume"}
        </button>
        <button
          type="button"
          onClick={() => setSeconds(initialSeconds)}
          className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-medium dark:border-zinc-800"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
