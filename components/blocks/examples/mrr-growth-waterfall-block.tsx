"use client"

import * as React from "react"

const BUCKETS = [
  { label: "New", amount: "+$18,400", pct: 68, color: "bg-emerald-500" },
  { label: "Expansion", amount: "+$9,200", pct: 42, color: "bg-sky-500" },
  { label: "Churned", amount: "-$2,100", pct: 14, color: "bg-rose-500" },
]

export default function MrrGrowthWaterfallBlock({ variant = "Default" }: { variant?: string }) {
  const [selected, setSelected] = React.useState(BUCKETS[0].label)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold">MRR Growth Waterfall</h2>
          <p className="text-xs text-zinc-500">Focused: {selected}</p>
        </div>
        <span className="font-mono text-sm font-bold text-emerald-500">+$25,500 net</span>
      </div>
      <div className="space-y-3">
        {BUCKETS.map((b) => (
          <button key={b.label} type="button" onClick={() => setSelected(b.label)} className="block w-full text-left text-xs space-y-1">
            <div className="flex justify-between font-mono">
              <span>{b.label}</span>
              <span>{b.amount}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className={`h-full rounded-full ${b.color}`} style={{ width: `${b.pct}%` }} />
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
