"use client"

import * as React from "react"

const PLANS = [
  { name: "Starter", monthly: 0, annual: 0 },
  { name: "Pro", monthly: 29, annual: 22 },
  { name: "Team", monthly: 79, annual: 59 },
]

export default function AnnualSavingsMatrixBlock({ variant = "Default" }: { variant?: string }) {
  const [annual, setAnnual] = React.useState(true)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-4xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 text-zinc-950 dark:text-zinc-50 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Annual vs Monthly Savings</h2>
        <button type="button" onClick={() => setAnnual((a) => !a)} className="rounded-full border border-zinc-200 dark:border-zinc-800 px-3.5 py-1 text-xs font-medium">
          {annual ? "Showing Annual (-24%)" : "Showing Monthly"}
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {PLANS.map((p) => {
          const price = annual ? p.annual : p.monthly
          const saved = (p.monthly - p.annual) * 12
          return (
            <div key={p.name} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5">
              <div className="text-xs font-semibold text-zinc-500">{p.name}</div>
              <div className="mt-2 text-2xl font-bold tabular-nums">${price}<span className="text-xs font-normal text-zinc-500">/mo</span></div>
              <div className="mt-2 text-[11px] text-emerald-600 dark:text-emerald-400">
                {saved > 0 ? `Save $${saved}/yr on annual` : "Free forever"}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
