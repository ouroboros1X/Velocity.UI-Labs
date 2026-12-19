"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(false)
  const items = [
    ["2025", "Nettle", "Silver"],
    ["2024", "Atlas", "Gold"],
    ["2023", "Field", "Bronze"],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Recognition</h2>
        <button
          className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white"
          onClick={() => set(!v)}
        >
          Sort by {v ? "year" : "project"} ↓
        </button>
      </header>
      {(v ? [...items].sort((a, b) => a[1].localeCompare(b[1])) : items).map(([y, p, m]) => (
        <div key={p} className="flex flex-wrap items-center justify-between gap-3 border-t py-5">
          <time>{y}</time>
          <b className="text-xl font-semibold tracking-tight">{p}</b>
          <span>{m}</span>
        </div>
      ))}
    </section>
  )
}
