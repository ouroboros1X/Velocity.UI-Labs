"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [k, pick] = useState(8)
  const risks = [
    "Typo",
    "Copy delay",
    "Photo rights",
    "Short staffing",
    "Spec drift",
    "Partner exit",
    "Data loss",
    "Vendor outage",
    "Launch slip",
  ]
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Risk Matrix</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
          workspace
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="grid grid-cols-3 gap-2">
          {risks.map((r, i) => (
            <button
              key={r}
              title={r}
              aria-pressed={k === i}
              className="bg-rose-500/20 aria-pressed:ring-2"
              onClick={() => pick(i)}
            >
              {(1 + (i % 3)) * (1 + Math.floor(i / 3))}
            </button>
          ))}
        </div>
        <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
          <b>{risks[k]}</b>
          <p>Impact {1 + Math.floor(k / 3)} / 3</p>Likelihood {1 + (k % 3)} / 3
        </div>
      </div>
    </section>
  )
}
