"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(40)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <h2 className="text-xl font-semibold tracking-tight">$1,000 campaign</h2>
      <div className="my-6 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900">
          Search<p className="text-3xl font-semibold tracking-tight sm:text-5xl">${10 * v}</p>
        </div>
        <div className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900">
          Social<p className="text-3xl font-semibold tracking-tight sm:text-5xl">${1000 - v * 10}</p>
        </div>
      </div>
      <input
        className="w-full"
        aria-label="Search budget share"
        type="range"
        value={v}
        onChange={(e) => set(+e.target.value)}
      />
      <p>{Math.floor((v * 10) / 25 + (1000 - v * 10) / 40)} estimated leads at $25 and $40 per lead</p>
    </section>
  )
}
