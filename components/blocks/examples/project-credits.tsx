"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = [
    ["Direction", "Maya Ellis", "Director"],
    ["Sound", "River Snow", "Composer"],
    ["Image", "Sam Kelly", "Cinematographer"],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <aside className="rounded-xl bg-gradient-to-br from-violet-900 to-red-600 p-6 text-white">
          <p>Short film · 12 min</p>
          <h2 className="text-5xl italic font-serif my-8">After Dark</h2>
        </aside>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            {items.map(([s], i) => (
              <button
                className="text-sm aria-pressed:underline"
                key={s}
                onClick={() => set(i)}
                aria-pressed={i === v}
              >
                {s}
              </button>
            ))}
          </div>
          <p className="mt-10 font-mono text-xs uppercase tracking-widest opacity-70">{items[v][2]}</p>
          <p className="text-xl font-semibold tracking-tight">{items[v][1]}</p>
        </div>
      </div>
    </section>
  )
}
