"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(false)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="rounded-2xl border-2 border-dashed p-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest opacity-70">First project</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl my-3">20% off</h2>
          <small>Valid on annual plans</small>
        </div>
        <button
          className="bg-fuchsia-800 text-white p-5 rounded-xl font-mono"
          aria-pressed={v}
          onClick={() => set(!v)}
        >
          {v ? "START20" : "Reveal offer"}
        </button>
      </div>
    </section>
  )
}
