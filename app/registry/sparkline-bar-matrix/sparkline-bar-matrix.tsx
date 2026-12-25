"use client"

import * as React from "react"

const SERIES: Record<"7D" | "30D" | "90D", number[]> = {
  "7D": [42, 68, 55, 81, 74, 93, 88],
  "30D": [38, 44, 51, 49, 63, 72, 68, 79, 84, 91, 86, 95],
  "90D": [25, 31, 45, 52, 48, 66, 71, 64, 78, 82, 90, 97],
}

export function SparklineBarMatrix() {
  const [period, setPeriod] = React.useState<"7D" | "30D" | "90D">("7D")
  const [hovered, setHovered] = React.useState<number | null>(null)
  const values = SERIES[period]
  const activeVal = hovered !== null ? values[hovered] : values[values.length - 1]

  return (
    <div className="w-full max-w-sm rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-zinc-500">Edge Requests / s</p>
          <p className="text-xl font-bold tabular-nums">{activeVal}k</p>
        </div>
        <div className="flex gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 p-0.5">
          {(["7D", "30D", "90D"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
                period === p
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <div className="flex h-24 items-end gap-1.5" role="img" aria-label="Request throughput sparkline">
        {values.map((v, i) => (
          <button
            key={i}
            type="button"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            aria-label={`Point ${i + 1}: ${v}k`}
            style={{ height: `${v}%` }}
            className={`flex-1 rounded-t-md transition-all ${
              hovered === i
                ? "bg-emerald-500"
                : "bg-zinc-900/80 dark:bg-zinc-100/80 hover:bg-emerald-500"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
