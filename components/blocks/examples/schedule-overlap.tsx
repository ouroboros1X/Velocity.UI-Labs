"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [h, set] = useState(11),
    [n, change] = useState(2)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Schedule Overlap
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          scheduling
        </span>
      </header>
      <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
        {[
          [10, 2],
          [14, 1],
          [h, n],
        ].map(([a, b], i) => (
          <div
            key={i}
            className="my-2 rounded bg-sky-700 p-1 text-xs text-white"
            style={{ marginLeft: (a - 8) * 8 + "%", width: b * 8 + "%" }}
          >
            {a}h
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
        <label>
          Start {h}h
          <input
            type="range"
            min="8"
            max="16"
            value={h}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
        <label>
          Duration {n}h
          <input
            type="range"
            min="1"
            max="4"
            value={n}
            onChange={(e) => change(+e.target.value)}
          />
        </label>
        <b>
          {(h < 12 && h + n > 10) || (h < 15 && h + n > 14)
            ? "Conflict"
            : "Free"}
        </b>
      </div>
    </section>
  )
}
