"use client"

import * as React from "react"

export function GaugeArcMeter() {
  const [value, setValue] = React.useState(72)
  const radius = 56
  const arcLen = Math.PI * radius
  const offset = arcLen * (1 - value / 100)
  const color = value >= 85 ? "text-rose-500" : value >= 60 ? "text-amber-500" : "text-emerald-500"

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50">
      <div className="relative flex h-24 w-40 items-end justify-center">
        <svg className="h-24 w-40" viewBox="0 0 140 80">
          <path
            d="M 14 70 A 56 56 0 0 1 126 70"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            className="text-zinc-200 dark:text-zinc-800"
          />
          <path
            d="M 14 70 A 56 56 0 0 1 126 70"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={arcLen}
            strokeDashoffset={offset}
            className={`transition-all duration-300 ${color}`}
          />
        </svg>
        <div className="absolute bottom-1 text-center">
          <span className="font-mono text-xl font-bold tabular-nums">{value}%</span>
          <div className="text-[10px] text-zinc-500">GPU Memory</div>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label="Gauge value"
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-full accent-zinc-900 dark:accent-zinc-100"
      />
    </div>
  )
}
