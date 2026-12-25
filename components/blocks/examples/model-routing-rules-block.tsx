"use client"

import * as React from "react"

const RULES = [
  { task: "Code Generation", model: "Velocity-Pro-1" },
  { task: "Autocomplete", model: "Velocity-Fast-1" },
  { task: "Architecture Review", model: "Velocity-Reasoner" },
]

export default function ModelRoutingRulesBlock({ variant = "Default" }: { variant?: string }) {
  const [routes, setRoutes] = React.useState(RULES)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <h2 className="text-base font-semibold">Model Routing Rules</h2>
      <div className="space-y-2 text-xs">
        {routes.map((r, i) => (
          <div key={r.task} className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2.5">
            <span className="font-medium">{r.task}</span>
            <select
              value={r.model}
              aria-label={`Model for ${r.task}`}
              onChange={(e) => setRoutes((p) => p.map((item, idx) => (idx === i ? { ...item, model: e.target.value } : item)))}
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1 font-mono"
            >
              <option>Velocity-Pro-1</option>
              <option>Velocity-Fast-1</option>
              <option>Velocity-Reasoner</option>
            </select>
          </div>
        ))}
      </div>
    </section>
  )
}
