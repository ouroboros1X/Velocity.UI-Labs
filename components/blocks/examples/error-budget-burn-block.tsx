"use client"

import * as React from "react"

export default function ErrorBudgetBurnBlock({ variant = "Default" }: { variant?: string }) {
  const [window, setWindow] = React.useState<"7d" | "30d">("30d")
  const remaining = window === "30d" ? 84 : 96

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold">SLO Error Budget</h2>
          <p className="text-xs text-zinc-500">99.95% availability target</p>
        </div>
        <div className="flex gap-1">
          {(["7d", "30d"] as const).map((w) => (
            <button key={w} type="button" onClick={() => setWindow(w)} className={`rounded-lg px-2.5 py-1 text-xs ${window === w ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200 dark:border-zinc-800 text-zinc-500"}`}>
              {w}
            </button>
          ))}
        </div>
      </div>
      <div className="text-2xl font-bold font-mono">{remaining}% remaining</div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full bg-emerald-500 transition-all" style={{ width: `${remaining}%` }} />
      </div>
    </section>
  )
}
