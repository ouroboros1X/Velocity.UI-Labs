"use client";

import React, { useState } from "react";

export interface SpeedGaugeProps {
  defaultValue?: number;
  max?: number;
  unit?: string;
  className?: string;
}

export function SpeedGauge({
  defaultValue = 68,
  max = 100,
  unit = "req/s",
  className = "",
}: SpeedGaugeProps) {
  const [value, setValue] = useState(defaultValue);
  const ratio = Math.min(1, Math.max(0, value / max));
  const r = 56;
  const halfCirc = Math.PI * r;
  const dash = ratio * halfCirc;
  const angle = -90 + ratio * 180;
  const tone = ratio > 0.85 ? "#ef4444" : ratio > 0.6 ? "#f59e0b" : "#10b981";

  return (
    <div className={`flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950 ${className}`}>
      <svg viewBox="0 0 140 84" className="w-44 overflow-visible">
        <path
          d="M 14 74 A 56 56 0 0 1 126 74"
          fill="none"
          stroke="currentColor"
          strokeWidth={12}
          strokeLinecap="round"
          className="text-zinc-100 dark:text-zinc-900"
        />
        <path
          d="M 14 74 A 56 56 0 0 1 126 74"
          fill="none"
          stroke={tone}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${halfCirc}`}
          className="transition-all duration-300"
        />
        <g transform={`translate(70 74) rotate(${angle})`} className="transition-transform duration-300">
          <line x1="0" y1="0" x2="0" y2="-44" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" className="text-zinc-900 dark:text-zinc-100" />
          <circle cx="0" cy="0" r="4.5" fill="currentColor" className="text-zinc-900 dark:text-zinc-100" />
        </g>
      </svg>

      <div className="text-center">
        <div className="text-lg font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
          {value} <span className="text-xs font-normal text-zinc-500">{unit}</span>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={max}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        aria-label="Gauge throughput"
        className="w-full accent-indigo-500"
      />
    </div>
  );
}
