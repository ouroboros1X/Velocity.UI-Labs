"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [a, set] = useState([8, 7, 9, 6, 8])
  const total = a.reduce((x, y) => x + y)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Weekly Timesheet
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
          productivity
        </span>
      </header>
      <div className="grid grid-cols-5 gap-2">
        {a.map((n, i) => (
          <label key={i}>
            {"MTWTF"[i]}
            <input
              type="number"
              className="w-full"
              value={n}
              onChange={(e) =>
                set(
                  a.map((x, j) =>
                    i === j ? Math.max(0, Math.min(24, +e.target.value)) : x,
                  ),
                )
              }
            />
          </label>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
        Regular {Math.min(40, total)}h · Extra {Math.max(0, total - 40)}h
        <b>{total}h</b>
      </div>
    </section>
  )
}
