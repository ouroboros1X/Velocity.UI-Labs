"use client"
import * as React from "react"

const SPEND = [
  { label: "Velocity-Pro", pct: 62, cost: "$412" },
  { label: "Velocity-Fast", pct: 28, cost: "$118" },
  { label: "Embeddings", pct: 10, cost: "$42" },
]

export default function TokenSpendBreakdownBlock({ variant = "Default" }: { variant?: string }) {
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex justify-between">
        <h2 className="text-base font-semibold">Monthly AI Token Spend</h2>
        <span className="font-mono text-sm font-bold">$572</span>
      </div>
      <div className="space-y-3 text-xs">
        {SPEND.map((s) => (
          <div key={s.label} className="space-y-1">
            <div className="flex justify-between font-mono"><span>{s.label}</span><span>{s.cost}</span></div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className="h-full bg-emerald-500" style={{ width: `${s.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
