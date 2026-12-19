"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [level, set] = useState(1),
    [salary, edit] = useState(110)
  const min = 60 + level * 30
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Pay Band Explorer
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          people
        </span>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        {["Associate", "Senior", "Lead"].map((s, i) => (
          <button
            className="aria-pressed:bg-indigo-600 aria-pressed:text-white"
            aria-pressed={i === level}
            key={s}
            onClick={() => set(i)}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
        Salary · ${salary}k
        <input
          className="w-full"
          type="range"
          min="40"
          max="190"
          value={salary}
          onChange={(e) => edit(+e.target.value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
          ${min}k – ${min + 40}k
          <b>
            {salary < min ? "Below" : salary > min + 40 ? "Above" : "Within"}{" "}
            band
          </b>
        </div>
      </div>
    </section>
  )
}
