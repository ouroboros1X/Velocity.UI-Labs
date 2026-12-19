"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = [
    ["New trials", 125, 375],
    ["Conversions", 72, 96],
    ["Referrals", 12, 42],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <p className="font-mono text-xs uppercase tracking-widest opacity-70">Acme / Growth study</p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl my-5">
        +{Math.round((Number(items[v][2]) / Number(items[v][1]) - 1) * 100)}%
      </h2>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          aria-label="Metric"
          className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900"
          value={v}
          onChange={(e) => set(+e.target.value)}
        >
          {items.map(([s], i) => (
            <option key={s} value={i}>
              {s}
            </option>
          ))}
        </select>
        <span>
          {items[v][1]} before → {items[v][2]} after
        </span>
      </div>
    </section>
  )
}
