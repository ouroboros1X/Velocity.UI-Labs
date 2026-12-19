"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [a, set] = useState([75, 95, 60])
  const score = Math.round(a.reduce((x, y) => x + y) / 3)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Project Health</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300">
          workspace
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
          Readiness<p className="text-3xl font-semibold">{score}%</p>
          {score >= 80 ? "Ready" : score >= 50 ? "Monitor" : "Escalate"}
        </div>
        <div>
          {a.map((n, i) => (
            <label
              className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
              key={i}
            >
              {["Quality", "Staffing", "Timeline"][i]}
              <input
                type="range"
                value={n}
                onChange={(e) =>
                  set(a.map((x, j) => (i === j ? +e.target.value : x)))
                }
              />
              {n}
            </label>
          ))}
        </div>
      </div>
    </section>
  )
}
