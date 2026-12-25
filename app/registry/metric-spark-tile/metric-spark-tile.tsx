"use client"
import * as React from "react"

export function MetricSparkTile() {
  const pts = [30, 48, 42, 66, 61, 84, 92]
  return (
    <div className="w-full max-w-xs rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50 space-y-3">
      <div className="flex justify-between text-xs"><span className="text-zinc-500">Weekly Installs</span><span className="font-mono text-emerald-500">+24%</span></div>
      <div className="text-2xl font-bold tabular-nums">18,420</div>
      <div className="flex h-10 items-end gap-1">
        {pts.map((v, i) => <div key={i} className="flex-1 rounded-t bg-emerald-500/80" style={{ height: `${v}%` }} />)}
      </div>
    </div>
  )
}
