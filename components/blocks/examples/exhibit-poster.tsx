"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(false)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <button
        className="block w-full bg-yellow-300 text-left text-black p-6"
        onClick={() => set(!v)}
        aria-pressed={v}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <b>Galerie 04</b>↻ Flip
        </div>
        {v ? (
          <div className="py-12">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">West Hall</h2>
            <p>14 Canal Street · Free admission</p>
            <p>Tue through Sun · 10am to 6pm</p>
          </div>
        ) : (
          <h2 className="py-10 text-6xl font-black tracking-tighter">
            IN
            <br />
            MOTION.
          </h2>
        )}
        <span className="font-mono text-xs uppercase tracking-widest opacity-70">
          September 12 — October 4
        </span>
      </button>
    </section>
  )
}
