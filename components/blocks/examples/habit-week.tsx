"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [a, set] = useState([1, 2, 7, 8, 9])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Habit Week</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          productivity
        </span>
      </header>
      <progress max={21} value={a.length} /> {a.length}/21
      {["Read", "Walk", "Journal"].map((h, i) => (
        <div
          key={h}
          className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
        >
          {h}
          <div className="flex flex-wrap items-center gap-2">
            {[0, 1, 2, 3, 4, 5, 6].map((d) => {
              const k = i * 7 + d
              return (
                <button
                  key={d}
                  className="aria-pressed:bg-indigo-600 aria-pressed:text-white"
                  aria-pressed={a.includes(k)}
                  onClick={() =>
                    set(a.includes(k) ? a.filter((x) => x !== k) : [...a, k])
                  }
                >
                  {"MTWTFSS"[d]}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </section>
  )
}
