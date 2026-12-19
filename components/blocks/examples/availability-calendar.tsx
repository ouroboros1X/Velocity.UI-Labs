"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = [
    ["April", "100"],
    ["May", "65"],
    ["June", "25"],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Booking windows</h2>
        <select
          className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900"
          aria-label="Month"
          value={v}
          onChange={(e) => set(+e.target.value)}
        >
          {items.map(([m], i) => (
            <option key={m} value={i}>
              {m}
            </option>
          ))}
        </select>
      </div>
      <div className="flex gap-1 my-6">
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            className={"flex-1 h-24 rounded " + (i < +items[v][1] / 5 ? "bg-zinc-500" : "bg-green-400")}
          />
        ))}
      </div>
      <b>{20 - Number(items[v][1]) / 5} studio days available</b>
    </section>
  )
}
