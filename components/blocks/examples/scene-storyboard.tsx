"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = [
    ["Wide", "Static establishing shot", "4s"],
    ["Close", "Slow dolly in", "7s"],
    ["Detail", "Rack focus", "3s"],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <p className="font-mono text-xs uppercase tracking-widest opacity-70">Shot list / Scene 7</p>
      <div className="flex gap-2 my-4">
        {items.map(([s], i) => (
          <button
            key={s}
            onClick={() => set(i)}
            aria-pressed={v === i}
            className="flex-1 rounded-xl bg-zinc-700 text-white py-16 text-xs aria-pressed:bg-sky-800 aria-pressed:flex-[2]"
          >
            {s}
          </button>
        ))}
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-3">
        {items[v][1]}
        <span>{items[v][2]}</span>
      </footer>
    </section>
  )
}
