"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = [
    ["Living", "42"],
    ["Studio", "26"],
    ["Patio", "32"],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">House no. 19</h2>
        <span className="font-mono text-xs uppercase tracking-widest opacity-70">Ground floor</span>
      </div>
      <div className="my-5 grid grid-cols-2 gap-1 border-4 p-2">
        {items.map(([s], i) => (
          <button
            key={s}
            onClick={() => set(i)}
            aria-pressed={v === i}
            className="border-2 py-10 first:row-span-2 aria-pressed:bg-teal-800 aria-pressed:text-white"
          >
            {s}
          </button>
        ))}
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-3">
        {items[v][0]}
        <b>{items[v][1]} m²</b>
      </footer>
    </section>
  )
}
