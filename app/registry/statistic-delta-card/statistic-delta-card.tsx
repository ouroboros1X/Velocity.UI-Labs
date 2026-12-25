"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"

const DATA = {
  MoM: { value: "$84,920", delta: "+14.2%", targetPct: 86 },
  YoY: { value: "$912,400", delta: "+118.4%", targetPct: 94 },
} as const

export function StatisticDeltaCard() {
  const [period, setPeriod] = React.useState<"MoM" | "YoY">("MoM")
  const current = DATA[period]

  return (
    <div className="w-full max-w-xs rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-500">Net Recurring Revenue</span>
        <div className="flex rounded-lg border border-zinc-200 dark:border-zinc-800 p-0.5 text-[11px]">
          {(["MoM", "YoY"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`rounded-md px-2 py-0.5 font-medium ${
                period === p ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-500"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-baseline gap-2.5">
        <span className="text-2xl font-bold tabular-nums">{current.value}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
          <TrendingUp className="h-3 w-3" />
          {current.delta}
        </span>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-[11px] text-zinc-500">
          <span>Target attainment</span>
          <span className="font-mono">{current.targetPct}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${current.targetPct}%` }} />
        </div>
      </div>
    </div>
  )
}
