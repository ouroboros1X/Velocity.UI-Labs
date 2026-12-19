"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [rows, set] = useState([
    "Review docs",
    "Fix onboarding",
    "Ship search",
    "Update icons",
  ])
  function move(i: number, j: number) {
    let copy = [...rows]
    copy.splice(j, 0, ...copy.splice(i, 1))
    set(copy)
  }
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Priority Queue</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
          workspace
        </span>
      </header>
      {rows.map((r, i) => (
        <div
          key={r}
          className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
        >
          <span>
            {i + 1}. {r}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button disabled={!i} onClick={() => move(i, i - 1)}>
              Up
            </button>
            <button
              disabled={i === rows.length - 1}
              onClick={() => move(i, i + 1)}
            >
              Down
            </button>
          </div>
        </div>
      ))}
    </section>
  )
}
