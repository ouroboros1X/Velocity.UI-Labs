"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(2025)
  const items = [
    ["2025", "Wind instruments"],
    ["2024", "In praise of parks"],
    ["2025", "Blue hour"],
    ["2023", "Old maps"],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <nav className="grid gap-3">
          {[2025, 2024, 2023].map((y) => (
            <button
              key={y}
              onClick={() => set(y)}
              aria-pressed={v === y}
              className="text-3xl font-semibold tracking-tight sm:text-5xl opacity-40 text-left aria-pressed:opacity-100"
            >
              {y}
            </button>
          ))}
        </nav>
        <ol className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900">
          {items
            .filter(([y]) => Number(y) === v)
            .map(([, s], i) => (
              <li className="py-4 border-b" key={s}>
                0{i + 1} / {s}
              </li>
            ))}
        </ol>
      </div>
    </section>
  )
}
