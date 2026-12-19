"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [days, set] = useState([8, 6, 9])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Sprint Capacity
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          workspace
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          {days.map((n, i) => (
            <label
              key={i}
              className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
            >
              {["Inez", "Ty", "Lee"][i]}
              <input
                type="range"
                min="0"
                max="10"
                value={n}
                onChange={(e) =>
                  set(days.map((v, j) => (i === j ? +e.target.value : v)))
                }
              />
              {n} days
            </label>
          ))}
        </div>
        <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
          Available points
          <p className="text-3xl font-semibold">
            {days.reduce((a, b) => a + b) * 2}
          </p>
          Target 48
          <progress
            className="w-full"
            value={days.reduce((a, b) => a + b) * 2}
            max={48}
          />
        </div>
      </div>
    </section>
  )
}
