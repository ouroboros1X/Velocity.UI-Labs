"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = [
    ["Welcome", "Good to see you.", "User verified."],
    ["Error", "Try another card.", "Invalid payment."],
    ["Success", "Your order is ready.", "Transaction executed."],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <b>Language guide</b>
        <select
          aria-label="Context"
          className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white bg-transparent"
          value={v}
          onChange={(e) => set(+e.target.value)}
        >
          {items.map(([s], i) => (
            <option key={s} value={i}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 mt-6">
        <p className="rounded-xl p-5 text-green-950 bg-green-100">✓ {items[v][1]}</p>
        <p className="rounded-xl p-5 text-red-950 bg-red-100">× {items[v][2]}</p>
      </div>
    </section>
  )
}
