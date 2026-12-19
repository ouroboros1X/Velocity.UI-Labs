"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [mask, set] = useState(21),
    [hour, time] = useState("10:00")
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Focus Schedule</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300">
          scheduling
        </span>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d, i) => (
          <button
            className="aria-pressed:bg-violet-600 aria-pressed:text-white"
            key={d}
            aria-pressed={!!(mask & (1 << i))}
            onClick={() => set(mask ^ (1 << i))}
          >
            {d}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
        <input
          type="time"
          value={hour}
          aria-label="Focus starts"
          onChange={(e) => time(e.target.value)}
        />
        <span>
          {hour ? mask.toString(2).split("1").length - 1 : 0} quiet hours per
          week
        </span>
      </div>
    </section>
  )
}
