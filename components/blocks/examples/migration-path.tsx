"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = [
    ["Spreadsheet", "Export CSV", "Match columns"],
    ["Cloud drive", "Connect account", "Choose folders"],
    ["Local files", "Select documents", "Review sizes"],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <aside>
          <p className="font-mono text-xs uppercase tracking-widest opacity-70">Moving from</p>
          {items.map(([s], i) => (
            <button
              key={s}
              onClick={() => set(i)}
              aria-pressed={i === v}
              className="block my-3 text-xl opacity-50 aria-pressed:opacity-100"
            >
              {s}
            </button>
          ))}
        </aside>
        <ol className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900 list-decimal list-inside">
          {[...items[v].slice(1), "Confirm import"].map((s) => (
            <li className="py-3" key={s}>
              {s}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
