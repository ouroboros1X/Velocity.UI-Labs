"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(-1)
  const items = ["Aperture", "Shutter speed", "White balance"]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <h2 className="font-mono text-xs uppercase tracking-widest opacity-70">
        Photography · Knowledge check
      </h2>
      <p className="text-xl font-semibold tracking-tight my-5">
        Which camera setting controls exposure time?
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((s, i) => (
          <button
            key={s}
            onClick={() => set(i)}
            aria-pressed={v === i}
            className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white"
          >
            {s}
          </button>
        ))}
      </div>
      {v >= 0 && (
        <p className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900 mt-5">
          {
            [
              "Aperture controls lens opening.",
              "Correct. The shutter sets exposure duration.",
              "White balance adjusts color temperature.",
            ][v]
          }
        </p>
      )}
    </section>
  )
}
