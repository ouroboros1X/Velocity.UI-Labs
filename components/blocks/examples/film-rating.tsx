"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <b>Wild Current · 94 min</b>
        <p>★ {v ? ((32 + v) / 9).toFixed(1) : 4} audience average</p>
      </div>
      <div className="text-center py-9">
        <h2 className="text-xl font-semibold tracking-tight">
          {v ? "Your rating · " + v + "/5" : "Rate this film"}
        </h2>
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            aria-label={i + " stars"}
            className="text-4xl p-1 text-amber-500"
            onClick={() => set(i)}
          >
            {i <= v ? "★" : "☆"}
          </button>
        ))}
      </div>
      {v > 0 && (
        <button
          className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white"
          onClick={() => set(0)}
        >
          Remove rating
        </button>
      )}
    </section>
  )
}
