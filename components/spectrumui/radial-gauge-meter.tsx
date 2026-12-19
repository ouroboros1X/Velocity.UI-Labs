"use client";

import React, { useState } from "react";

export interface RadialGaugeMeterProps {
  className?: string;
}

export function RadialGaugeMeter({ className = "" }: RadialGaugeMeterProps) {
  const [value, setValue] = useState(74);
  const radius = 44;
  const halfCirc = Math.PI * radius;
  const dashOffset = halfCirc * (1 - value / 100);
  const strokeColor = value > 85 ? "text-rose-500" : value > 65 ? "text-amber-500" : "text-emerald-500";

  return (
    <div
      className={`w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-4 text-center text-xs text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="font-semibold">Cluster Health Score</div>
      <div className="relative mx-auto mt-2 flex h-24 w-36 items-end justify-center">
        <svg viewBox="0 0 110 62" className="h-24 w-36 overflow-visible">
          <path
            d="M 11 55 A 44 44 0 0 1 99 55"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            className="text-zinc-200 dark:text-zinc-800"
          />
          <path
            d="M 11 55 A 44 44 0 0 1 99 55"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={halfCirc}
            strokeDashoffset={dashOffset}
            className={`${strokeColor} transition-all duration-200`}
          />
        </svg>
        <span className="absolute bottom-1 font-mono text-xl font-bold tabular-nums">{value}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="mt-2 w-full accent-emerald-500"
      />
    </div>
  );
}
