"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [p, set] = useState([24, 52, 8])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Reading Shelf</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-300">
          productivity
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-3">
        {p.map((n, i) => (
          <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900" key={i}>
            <div className="mb-3 h-24 rounded-lg bg-teal-800 p-3 text-white">
              {["Deep sea", "Letterforms", "At dawn"][i]}
            </div>
            <label>
              Page {n} / 120
              <input
                className="w-full"
                type="range"
                max="120"
                value={n}
                onChange={(e) =>
                  set(p.map((x, j) => (i === j ? +e.target.value : x)))
                }
              />
            </label>
            {n === 120 ? "Finished" : 120 - n + " left"}
          </div>
        ))}
      </div>
    </section>
  )
}
