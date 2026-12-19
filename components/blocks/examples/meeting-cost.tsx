"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [people, set] = useState(6),
    [mins, edit] = useState(30)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Meeting Cost</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
          scheduling
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
            Attendees {people}
            <input
              type="range"
              min="1"
              max="20"
              value={people}
              onChange={(e) => set(+e.target.value)}
            />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            {[15, 30, 60].map((n) => (
              <button
                key={n}
                className="aria-pressed:bg-emerald-600 aria-pressed:text-white"
                aria-pressed={mins === n}
                onClick={() => edit(n)}
              >
                {n}m
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
          Annual cost · 48 calls
          <p className="text-3xl font-semibold">${people * mins * 48}</p>
          {(people * mins * 48) / 60} hours at $60/h
        </div>
      </div>
    </section>
  )
}
