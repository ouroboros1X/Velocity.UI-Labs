"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(1)
  const items = ["Departure", "The crossing", "Coastline", "Return"]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Passage</h2>
      <p className="my-4">Up next · {items.find((_, i) => !(v & (1 << i))) || "Season complete"}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {items.map((s, i) => (
          <button
            className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900 text-left aria-pressed:opacity-50"
            onClick={() => set(v ^ (1 << i))}
            aria-pressed={!!(v & (1 << i))}
            key={s}
          >
            <span className="font-mono text-xs uppercase tracking-widest opacity-70">
              {v & (1 << i) ? "✓ Watched" : "Ep 0" + (i + 1)}
            </span>
            <p className="mt-5">{s}</p>
          </button>
        ))}
      </div>
    </section>
  )
}
