"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [n, set] = useState(3),
    [open, show] = useState(false)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Estimate Reveal
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-300">
          workspace
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-3">
        {["Sam", "Bea", "You"].map((s, i) => (
          <div key={s} className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
            {s}
            <p className="text-3xl font-semibold">
              {open ? [5, 8, n][i] : "?"}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
        {[1, 2, 3, 5, 8, 13].map((v) => (
          <button
            key={v}
            className="aria-pressed:bg-sky-600 aria-pressed:text-white"
            aria-pressed={n === v}
            onClick={() => {
              set(v)
              show(false)
            }}
          >
            {v}
          </button>
        ))}
        <button className="bg-sky-600 text-white" onClick={() => show(!open)}>
          {open ? "Hide" : "Reveal"}
        </button>
      </div>
      {open && <p>Median {[5, 8, n].sort((a, b) => a - b)[1]} points</p>}
    </section>
  )
}
