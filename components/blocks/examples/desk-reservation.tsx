"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [desk, set] = useState(0),
    [booked, book] = useState(0)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Desk Reservation
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          scheduling
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              disabled={n % 4 === 0}
              className="aria-pressed:bg-indigo-600 aria-pressed:text-white"
              aria-pressed={desk === n}
              onClick={() => set(n)}
            >
              {n % 4 ? n : "×"}
            </button>
          ))}
        </div>
        <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
          Floor 2
          <p className="text-3xl font-semibold">
            {booked ? "Desk " + booked : "Unreserved"}
          </p>
          <button
            disabled={!desk}
            onClick={() => book(booked === desk ? 0 : desk)}
          >
            {booked === desk ? "Cancel" : "Reserve " + desk}
          </button>
        </div>
      </div>
    </section>
  )
}
