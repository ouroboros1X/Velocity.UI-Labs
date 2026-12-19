"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = ["Banner", "Feed", "Rail"]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap gap-2">
        {items.map((s, i) => (
          <button
            key={s}
            className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white"
            onClick={() => set(i)}
            aria-pressed={i === v}
          >
            {s}
          </button>
        ))}
      </div>
      <div
        className="mt-5 p-6 rounded-xl text-white bg-gradient-to-r from-blue-700 to-indigo-900 flex flex-wrap justify-between items-center gap-5"
        style={{ maxWidth: ["100%", "380px", "200px"][v], minHeight: [100, 190, 260][v] }}
      >
        <b className="text-xl font-semibold tracking-tight">Start a new chapter.</b>
        <span className="font-mono text-xs uppercase tracking-widest opacity-70">Paper Press / 25</span>
      </div>
    </section>
  )
}
