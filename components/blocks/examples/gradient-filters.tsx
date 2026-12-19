"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = ["none", "grayscale(1)", "sepia(.85)", "hue-rotate(120deg)"]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div
        style={{
          filter: items[v],
          background: "conic-gradient(from 55deg at 25% 75%,#fc6,#ed2a45,#463bff,#fc6)",
        }}
        className="h-60 rounded-2xl"
      />
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        {["Original", "Mono", "Vintage", "Shift"].map((s, i) => (
          <button
            key={s}
            className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white"
            aria-pressed={v === i}
            onClick={() => set(i)}
          >
            {s}
          </button>
        ))}
      </div>
    </section>
  )
}
