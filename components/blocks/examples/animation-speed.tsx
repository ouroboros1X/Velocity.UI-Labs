"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(2)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="grid h-60 place-items-center bg-zinc-900 rounded-xl">
        <div
          className="motion-safe:animate-spin text-7xl text-lime-300"
          style={{ animationDuration: (v || 1) + "s", animationPlayState: v ? "running" : "paused" }}
        >
          ✳
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
        <b>Rotation</b>
        {[0, 4, 2, 1].map((n) => (
          <button
            key={n}
            aria-pressed={v === n}
            className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white"
            onClick={() => set(n)}
          >
            {n ? 2 / n + "×" : "Pause"}
          </button>
        ))}
      </div>
    </section>
  )
}
