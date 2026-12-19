"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [a, set] = useState([50, 25, 25])
  const total = a.reduce((x, y) => x + y)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Benefits Builder
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
          people
        </span>
      </header>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
        <strong className="text-3xl font-semibold">${200 - total}</strong>{" "}
        remaining
        <progress value={total} max={200} />
      </div>
      {a.map((v, i) => (
        <label
          key={i}
          className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
        >
          {["Transit", "Learning", "Wellness"][i]}
          <input
            type="range"
            min={0}
            max={200}
            step={5}
            value={v}
            onChange={(e) =>
              set(
                a.map((x, j) =>
                  i === j ? Math.min(+e.target.value, 200 - total + v) : x,
                ),
              )
            }
          />
          ${v}
        </label>
      ))}
    </section>
  )
}
