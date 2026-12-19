"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = ["1 / 1", "16 / 9", "4 / 5"]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div
          className="w-full max-w-xs mx-auto bg-gradient-to-tr from-blue-900 to-teal-400 text-white p-5 flex flex-col justify-between"
          style={{ aspectRatio: items[v] }}
        >
          <b>FORM / 05</b>
          <p className="text-xl font-semibold tracking-tight">Ocean air</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-5">Choose a format</h2>
          {items.map((s, i) => (
            <button
              key={s}
              className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white mr-2 mb-2"
              aria-pressed={i === v}
              onClick={() => set(i)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
