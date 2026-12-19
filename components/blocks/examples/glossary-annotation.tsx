"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = [
    ["kerning", "Space between a specific letter pair."],
    ["tracking", "Spacing adjusted across a run of text."],
    ["leading", "Distance between successive text baselines."],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <p className="font-mono text-xs uppercase tracking-widest opacity-70">Type essentials</p>
      <p className="font-serif text-3xl my-6">
        To balance type, consider{" "}
        {items.map(([s], i) => (
          <span key={s}>
            {i === 2 ? " and " : i === 1 ? ", " : ""}
            <button
              className="underline decoration-dotted aria-pressed:text-indigo-500"
              aria-pressed={i === v}
              onClick={() => set(i)}
            >
              {s}
            </button>
          </span>
        ))}
        .
      </p>
      <aside className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900">
        <b>{items[v][0]}</b> — {items[v][1]}
      </aside>
    </section>
  )
}
