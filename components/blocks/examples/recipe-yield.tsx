"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(2)
  const items = [
    ["Oats", 60],
    ["Milk", 140],
    ["Pears", 80],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <aside className="bg-orange-100 text-orange-950 rounded-xl p-6">
          <p>10 min / Breakfast</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl my-4">Pear oats</h2>
          <label>
            Serves {v}
            <input
              className="block mt-2"
              min="1"
              max="8"
              type="range"
              value={v}
              onChange={(e) => set(+e.target.value)}
            />
          </label>
        </aside>
        <div>
          {items.map(([s, n]) => (
            <p className="flex flex-wrap items-center justify-between gap-3 border-b py-4" key={s}>
              {s}
              <b>{Number(n) * v}g</b>
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
