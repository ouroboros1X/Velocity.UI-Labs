"use client"

import * as React from "react"

const STAGES = {
  "30d": [
    { name: "Landing Visits", count: 48200, pct: 100 },
    { name: "Docs Explored", count: 29400, pct: 61 },
    { name: "CLI Installed", count: 14100, pct: 29 },
    { name: "Production Deploy", count: 6850, pct: 14 },
  ],
  "90d": [
    { name: "Landing Visits", count: 142000, pct: 100 },
    { name: "Docs Explored", count: 91200, pct: 64 },
    { name: "CLI Installed", count: 46500, pct: 33 },
    { name: "Production Deploy", count: 24900, pct: 18 },
  ],
}

export default function AnalyticsRevenueFunnelBlock({ variant = "Default" }: { variant?: string }) {
  const [range, setRange] = React.useState<"30d" | "90d">("30d")
  const rows = STAGES[range]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-4xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <h2 className="text-lg font-bold">Adoption Conversion Funnel</h2>
          <p className="text-xs text-zinc-500">End-to-end developer activation stages</p>
        </div>
        <div className="inline-flex rounded-lg border border-zinc-200 dark:border-zinc-800 p-1 text-xs">
          {(["30d", "90d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded-md px-2.5 py-1 font-medium ${range === r ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-500"}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.name} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium">{row.name}</span>
              <span className="font-mono text-zinc-500">
                {row.count.toLocaleString()} ({row.pct}%)
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${row.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
