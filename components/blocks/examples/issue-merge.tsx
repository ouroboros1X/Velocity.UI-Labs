"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [a, set] = useState<number[]>([]),
    [rows, edit] = useState([
      "Nav jump",
      "Header shift",
      "Loading bug",
      "Layout jump",
    ])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Issue Merge</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-rose-700 dark:text-rose-300">
          workspace
        </span>
      </header>
      {rows.map((r, i) => (
        <label
          className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
          key={i}
        >
          {r}
          <input
            type="checkbox"
            checked={a.includes(i)}
            onChange={() =>
              set(a.includes(i) ? a.filter((j) => j !== i) : [...a, i])
            }
          />
        </label>
      ))}
      <button
        className="bg-rose-600 text-white"
        disabled={a.length < 2}
        onClick={() => {
          edit(
            rows
              .map((r, i) =>
                i === a[0] ? a.map((j) => rows[j]).join(" + ") : r,
              )
              .filter((_, i) => !a.slice(1).includes(i)),
          )
          set([])
        }}
      >
        Merge {a.length} selected
      </button>
    </section>
  )
}
