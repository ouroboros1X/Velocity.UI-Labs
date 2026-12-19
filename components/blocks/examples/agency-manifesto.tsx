"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = ["Make it legible.", "Remove the noise.", "Design for everyone.", "Leave room to grow."]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="border-l-4 border-orange-500 pl-5">
        <p className="font-mono text-xs uppercase tracking-widest opacity-70">Principles / 0{v + 1}</p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl my-10 font-serif italic">
          {items[v]}
        </h2>
        <footer className="flex flex-wrap items-center justify-between gap-3">
          <progress max={items.length} value={v + 1} />
          <button
            className="rounded-full bg-zinc-950 px-4 py-2 text-sm text-white dark:bg-white dark:text-zinc-950"
            onClick={() => set((v + 1) % items.length)}
          >
            Next principle →
          </button>
        </footer>
      </div>
    </section>
  )
}
