"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(2)
  const items = [
    "Routes reopened",
    "Teams reach summit",
    "Weather clears",
    "Base camp established",
    "Expedition begins",
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Alpine dispatches</h2>
        <span>
          {v} of {items.length}
        </span>
      </div>
      <ol className="ml-4 my-6 border-l">
        {items.slice(0, v).map((s, i) => (
          <li key={s} className="py-3 pl-4">
            <time className="font-mono text-xs uppercase tracking-widest opacity-70">{18 - i * 2}:00</time>
            <p>{s}</p>
          </li>
        ))}
      </ol>
      <button
        className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white"
        onClick={() => set(v === items.length ? 2 : v + 1)}
      >
        {v === items.length ? "Collapse" : "Show earlier dispatch"}
      </button>
    </section>
  )
}
