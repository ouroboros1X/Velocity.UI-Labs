"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [start, set] = useState("2027-01-04"),
    [days, change] = useState(7)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Recurring Sessions
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
          scheduling
        </span>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        <input
          aria-label="First session"
          type="date"
          value={start}
          onChange={(e) => set(e.target.value)}
        />
        <select
          aria-label="Repeat"
          value={days}
          onChange={(e) => change(+e.target.value)}
        >
          {[1, 7, 14, 28].map((n) => (
            <option value={n} key={n}>
              Every {n} days
            </option>
          ))}
        </select>
      </div>
      {start &&
        [1, 2, 3].map((i) => (
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
            key={i}
          >
            Session {i + 1}
            <b>
              {new Date(Date.parse(start) + days * i * 86400000)
                .toISOString()
                .slice(0, 10)}
            </b>
          </div>
        ))}
    </section>
  )
}
