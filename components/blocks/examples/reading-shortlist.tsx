"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = [
    ["City after dusk", 7],
    ["Sound and space", 12],
    ["Everyday objects", 5],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <h2 className="text-xl font-semibold tracking-tight">Weekend reading</h2>
      {items.map(([s, n], i) => (
        <label key={s} className="flex flex-wrap items-center justify-between gap-3 py-5 border-b">
          <span>
            <input type="checkbox" checked={!!(v & (1 << i))} onChange={() => set(v ^ (1 << i))} /> {s}
          </span>
          {n} min
        </label>
      ))}
      <footer className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900 flex flex-wrap items-center justify-between gap-3 mt-4">
        Saved reading time<b>{items.reduce((a, r, i) => a + (v & (1 << i) ? Number(r[1]) : 0), 0)} min</b>
      </footer>
    </section>
  )
}
