"use client"

import * as React from "react"

const MODELS = [
  { name: "Velocity-Pro-1", passRate: 94.2, latency: "420ms", cost: "$1.80" },
  { name: "Velocity-Fast-1", passRate: 89.6, latency: "160ms", cost: "$0.35" },
  { name: "Velocity-Reasoner", passRate: 97.1, latency: "1.4s", cost: "$4.20" },
]

export default function AiEvalBenchmarkBlock({ variant = "Default" }: { variant?: string }) {
  const [selected, setSelected] = React.useState(MODELS[0].name)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-4xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <h2 className="text-base font-semibold">AI Evaluation Benchmark</h2>
          <p className="text-xs text-zinc-500">Compare pass rates, median latency, and cost per 1M tokens.</p>
        </div>
        <span className="rounded-full border border-zinc-200 dark:border-zinc-800 px-3 py-1 font-mono text-xs">
          Active: {selected}
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {MODELS.map((m) => (
          <button
            key={m.name}
            type="button"
            onClick={() => setSelected(m.name)}
            className={`rounded-2xl border p-4 text-left transition ${
              selected === m.name
                ? "border-emerald-500 bg-emerald-500/5"
                : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
            }`}
          >
            <div className="text-xs font-semibold">{m.name}</div>
            <div className="mt-3 text-2xl font-bold tabular-nums">{m.passRate}%</div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className="h-full bg-emerald-500" style={{ width: `${m.passRate}%` }} />
            </div>
            <div className="mt-3 flex justify-between font-mono text-[11px] text-zinc-500">
              <span>{m.latency}</span>
              <span>{m.cost}/1M</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
