"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [ids, set] = useState([0, 1])
  const slots = [
    [9, 11, 14],
    [9, 10, 14],
    [10, 14, 16],
  ]
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Team Availability
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-rose-700 dark:text-rose-300">
          scheduling
        </span>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        {["Jan", "Mai", "Cleo"].map((r, i) => (
          <button
            className="aria-pressed:bg-rose-600 aria-pressed:text-white"
            key={r}
            aria-pressed={ids.includes(i)}
            onClick={() =>
              set(ids.includes(i) ? ids.filter((x) => x !== i) : [...ids, i])
            }
          >
            {r}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
        {[9, 10, 11, 14, 16].map((h) => (
          <div key={h} className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
            {h}:00
            <p>
              {ids.length && ids.every((i) => slots[i].includes(h))
                ? "Free"
                : "—"}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
