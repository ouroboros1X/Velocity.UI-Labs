"use client"
import * as React from "react"

export default function CacheHitRatioChartBlock({ variant = "Default" }: { variant?: string }) {
  const [range, setRange] = React.useState<"24h" | "7d">("24h")
  const vals = range === "24h" ? [88, 91, 93, 95, 94, 96] : [82, 85, 89, 91, 93, 94]
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex justify-between">
        <h2 className="text-base font-semibold">CDN Cache Hit Ratio</h2>
        <button type="button" onClick={() => setRange((r) => (r === "24h" ? "7d" : "24h"))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 font-mono text-xs">{range}</button>
      </div>
      <div className="flex h-24 items-end gap-2">
        {vals.map((v, i) => (
          <div key={i} className="flex-1 rounded-t-lg bg-emerald-500/80" style={{ height: `${v}%` }} title={`${v}%`} />
        ))}
      </div>
    </section>
  )
}
