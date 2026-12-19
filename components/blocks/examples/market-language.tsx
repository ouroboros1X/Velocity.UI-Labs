"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = [
    ["English", "Make space for ideas.", "Start for free"],
    ["Español", "Haz espacio para ideas.", "Empieza gratis"],
    ["Français", "Place aux idées.", "Commencez gratuitement"],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <b>Folio®</b>
        <select
          aria-label="Language"
          className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900"
          value={v}
          onChange={(e) => set(+e.target.value)}
        >
          {items.map(([s], i) => (
            <option value={i} key={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <article className="text-center py-8" lang={["en", "es", "fr"][v]}>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl mb-6">{items[v][1]}</h2>
        <p className="font-mono text-xs uppercase tracking-widest opacity-70">{items[v][2]}</p>
      </article>
    </section>
  )
}
