"use client"

import * as React from "react"
import { TrendingDown, TrendingUp } from "lucide-react"

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
  value: string
  delta?: string
  trend?: "up" | "down"
  series?: number[]
  accentColor?: string
}

/** KPI statistic card combining tabular metric readout, trend pill and crisp inline SVG sparkline. */
export function StatCard({
  label,
  value,
  delta = "+14.2%",
  trend = "up",
  series = [18, 24, 21, 32, 29, 44, 48, 56],
  accentColor = "#38bdf8",
  className,
  ...props
}: StatCardProps) {
  const max = Math.max(...series, 1)
  const min = Math.min(...series, 0)
  const range = Math.max(1, max - min)
  const points = series
    .map((v, i) => `${(i / Math.max(1, series.length - 1)) * 100},${32 - ((v - min) / range) * 28}`)
    .join(" ")

  return (
    <div
      className={[
        "w-full max-w-xs rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-neutral-500">{label}</span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
            trend === "up"
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
          }`}
        >
          {trend === "up" ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
          {delta}
        </span>
      </div>

      <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
        {value}
      </p>

      <svg viewBox="0 0 100 34" className="mt-3 h-9 w-full overflow-visible">
        <polyline
          fill="none"
          stroke={accentColor}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    </div>
  )
}
