"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [h, set] = useState(14)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Time Zone Planner
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-300">
          scheduling
        </span>
      </header>
      <label>
        UTC {h}:00
        <input
          className="w-full"
          type="range"
          min={0}
          max={23}
          value={h}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <div className="grid gap-3 sm:grid-cols-3">
        {[-5, 1, 9].map((d) => {
          const n = (h + d + 24) % 24
          return (
            <div
              className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900"
              key={d}
            >
              UTC {d > 0 ? "+" : ""}
              {d}
              <div className="text-3xl font-semibold">{n}:00</div>
              {n >= 9 && n < 18 ? "Office hours" : "Away"}{" "}
              {h + d < 0 ? "Yesterday" : h + d >= 24 ? "Tomorrow" : ""}
            </div>
          )
        })}
      </div>
    </section>
  )
}
