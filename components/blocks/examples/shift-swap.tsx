"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [names, set] = useState(["Liv", "Ren", "Leo", "Mia", "Seb"]),
    [a, pick] = useState(-1)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Shift Swap</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-rose-700 dark:text-rose-300">
          scheduling
        </span>
      </header>
      <p>Select two shifts to exchange owners</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {names.map((n, i) => (
          <button
            key={i}
            className="aria-pressed:bg-rose-600 aria-pressed:text-white"
            aria-pressed={a === i}
            onClick={() => {
              if (a < 0) return pick(i)
              set(names.map((s, j) => (j === i ? names[a] : j === a ? n : s)))
              pick(-1)
            }}
          >
            {["Mon", "Tue", "Wed", "Thu", "Fri"][i]}
            <strong className="block">{n}</strong>
          </button>
        ))}
      </div>
    </section>
  )
}
