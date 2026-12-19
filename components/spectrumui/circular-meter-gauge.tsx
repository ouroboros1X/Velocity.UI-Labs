"use client"

import * as React from "react"

export interface CircularMeterGaugeProps {
  value?: number
  label?: string
  className?: string
}

export function CircularMeterGauge({
  value: initialValue = 86,
  label = "Performance Score",
  className = "",
}: CircularMeterGaugeProps) {
  const [value, setValue] = React.useState(initialValue)
  const r = 46
  const circ = 2 * Math.PI * r
  const offset = circ - (value / 100) * circ
  const color = value >= 80 ? "#10b981" : value >= 50 ? "#f59e0b" : "#ef4444"

  return (
    <div className={`inline-flex flex-col items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm ${className}`}>
      <div className="relative h-28 w-28 flex items-center justify-center">
        <svg className="h-28 w-28 -rotate-90" viewBox="0 0 112 112">
          <circle cx="56" cy="56" r={r} fill="none" stroke="currentColor" strokeWidth="10" className="text-zinc-200 dark:text-zinc-800" />
          <circle
            cx="56" cy="56" r={r}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <span className="absolute font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{value}</span>
      </div>
      <div className="text-xs font-medium text-zinc-600 dark:text-zinc-400">{label}</div>
      <input
        type="range"
        min={10}
        max={100}
        value={value}
        aria-label={label}
        onChange={(e) => setValue(Number(e.target.value))}
        className="w-28 accent-emerald-500"
      />
    </div>
  )
}
