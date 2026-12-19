"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(false)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="size-16 grid place-items-center rounded-full bg-indigo-200 text-indigo-950">KM</div>
        <button
          className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white"
          onClick={() => set(!v)}
        >
          View {v ? "experience" : "skills"}
        </button>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl my-5">Kai Morgan</h2>
      <p>Creative developer · Toronto</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {(v ? ["WebGL / React", "Typography / Motion"] : ["2024–Now · North", "2020–24 · Studio 8"]).map(
          (s) => (
            <p key={s} className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900">
              {s}
            </p>
          ),
        )}
      </div>
    </section>
  )
}
