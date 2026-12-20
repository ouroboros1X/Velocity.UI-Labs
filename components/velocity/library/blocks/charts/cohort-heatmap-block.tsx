"use client"

import * as React from "react"

export type CohortHeatmapBlockVariant = "Users" | "Revenue"

export interface CohortHeatmapBlockProps {
  variant?: CohortHeatmapBlockVariant
  className?: string
}

const COHORTS = [
  { label: "Week 1", values: [100, 82, 74, 68, 64] },
  { label: "Week 2", values: [100, 86, 78, 72] },
  { label: "Week 3", values: [100, 88, 81] },
  { label: "Week 4", values: [100, 91] },
]

/** Weekly retention cohort heatmap grid with opacity-encoded percentage cells and metric switcher. */
export function CohortHeatmapBlock({ variant = "Users", className }: CohortHeatmapBlockProps) {
  const [mode, setMode] = React.useState<"Users" | "Revenue">(variant)

  return (
    <section
      className={[
        "w-full overflow-x-auto rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-between pb-4">
        <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100">Retention Cohorts ({mode})</h3>
        <div className="flex gap-1">
          {(["Users", "Revenue"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                mode === m
                  ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                  : "border border-neutral-200 text-neutral-500 dark:border-neutral-800"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5 font-mono text-[11px]">
        {COHORTS.map((row) => (
          <div key={row.label} className="grid grid-cols-[72px_repeat(5,1fr)] items-center gap-1.5">
            <span className="text-neutral-500">{row.label}</span>
            {Array.from({ length: 5 }, (_, idx) => {
              const v = row.values[idx]
              if (v === undefined) return <div key={idx} className="h-8 rounded-md bg-neutral-100/40 dark:bg-neutral-900/40" />
              const adj = mode === "Revenue" ? Math.min(100, v + 4) : v
              return (
                <div
                  key={idx}
                  className="flex h-8 items-center justify-center rounded-md font-semibold text-white"
                  style={{ backgroundColor: `rgba(14, 165, 233, ${Math.max(0.25, adj / 100)})` }}
                >
                  {adj}%
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </section>
  )
}
