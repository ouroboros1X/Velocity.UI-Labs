"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState<number[]>([])
  const items = [
    ["Identity", 3400],
    ["Web design", 4200],
    ["Packaging", 2100],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">What can we make together?</h2>
        <div>
          {items.map(([s, c], i) => (
            <button
              key={s}
              className="w-full flex flex-wrap items-center justify-between gap-3 py-3 border-b"
              onClick={() => set(v.includes(i) ? v.filter((n) => n !== i) : [...v, i])}
            >
              <span>
                {v.includes(i) ? "✓" : "+"} {s}
              </span>
              ${c}
            </button>
          ))}
          <p className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900 mt-5">
            From ${items.reduce((a, r, i) => a + (v.includes(i) ? Number(r[1]) : 0), 0)}
          </p>
        </div>
      </div>
    </section>
  )
}
