"use client"

import * as React from "react"

const COHORTS = [
  { week: "Nov 04", values: [100, 74, 62, 55, 51] },
  { week: "Nov 11", values: [100, 79, 68, 61] },
  { week: "Nov 18", values: [100, 82, 71] },
  { week: "Nov 25", values: [100, 86] },
]

export default function CohortRetentionHeatmapBlock({ variant = "Default" }: { variant?: string }) {
  const [hovered, setHovered] = React.useState<{ week: string; wkIdx: number; pct: number } | null>(null)

  const cellColor = (v: number) => {
    if (v >= 80) return "bg-emerald-500 text-white"
    if (v >= 65) return "bg-emerald-500/60 text-zinc-950 dark:text-white"
    if (v >= 55) return "bg-emerald-500/35 text-zinc-950 dark:text-white"
    return "bg-emerald-500/15 text-zinc-800 dark:text-zinc-200"
  }

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold">Weekly Cohort Retention</h2>
          <p className="text-xs text-zinc-500">Active workspace retention across signup weeks.</p>
        </div>
        <span className="font-mono text-xs text-zinc-500">
          {hovered ? `${hovered.week} · W${hovered.wkIdx}: ${hovered.pct}%` : "Hover a cell"}
        </span>
      </div>
      <div className="space-y-2">
        {COHORTS.map((row) => (
          <div key={row.week} className="grid grid-cols-6 items-center gap-2 text-xs">
            <span className="font-mono text-zinc-500">{row.week}</span>
            {Array.from({ length: 5 }).map((_, i) => {
              const val = row.values[i]
              if (val === undefined) return <div key={i} className="h-9 rounded-lg bg-zinc-100/50 dark:bg-zinc-900/40" />
              return (
                <button
                  key={i}
                  type="button"
                  onMouseEnter={() => setHovered({ week: row.week, wkIdx: i, pct: val })}
                  className={`h-9 rounded-lg font-mono text-xs font-semibold transition ${cellColor(val)}`}
                >
                  {val}%
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </section>
  )
}
