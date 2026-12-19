"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [i, set] = useState(1)
  const markets = ["Portland", "London", "Tokyo"]
  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Across time zones</h2>
        <span className="font-mono text-xs uppercase tracking-widest opacity-70">Customer footprint</span>
      </div>
      <div
        className="relative my-6 h-52 rounded-xl bg-sky-100"
        style={{
          backgroundImage: "radial-gradient(#86adc6 1px,transparent 1px)",
          backgroundSize: "9px 9px",
        }}
      >
        {markets.map((m, n) => (
          <button
            key={m}
            className="absolute rounded-lg bg-white p-2 text-xs text-black aria-pressed:bg-blue-700 aria-pressed:text-white"
            style={{ left: [5, 39, 69][n] + "%", top: [40, 18, 58][n] + "%" }}
            onClick={() => set(n)}
            aria-pressed={i === n}
          >
            {m}
          </button>
        ))}
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-3">
        <b>{markets[i]}</b>
        <span>{[240, 512, 325][i]} active teams</span>
        <span>{[14, 32, 19][i]} partners</span>
      </footer>
    </section>
  )
}
