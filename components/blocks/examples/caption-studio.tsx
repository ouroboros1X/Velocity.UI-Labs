"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = ["Classic", "Boxed", "High contrast"]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="relative min-h-56 bg-gradient-to-b from-sky-300 via-amber-100 to-slate-700 rounded-xl flex items-end justify-center p-6">
        <span
          className={
            [
              "text-white drop-shadow-md",
              "bg-black text-white p-2",
              "text-yellow-300 font-bold bg-black/90 p-2",
            ][v]
          }
        >
          The tide was turning.
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
        {items.map((s, i) => (
          <button className="aria-pressed:underline" aria-pressed={v === i} key={s} onClick={() => set(i)}>
            {s}
          </button>
        ))}
      </div>
    </section>
  )
}
