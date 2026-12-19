"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [scores, set] = useState([3, 4, 2])
  const avg = scores.reduce((a, b) => a + b) / 3
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Interview Scorecard
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-rose-700 dark:text-rose-300">
          people
        </span>
      </header>
      {scores.map((n, i) => (
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
          key={i}
        >
          {["Communication", "Design", "Execution"][i]}
          <div className="flex flex-wrap items-center gap-2">
            {[1, 2, 3, 4, 5].map((v) => (
              <button
                key={v}
                className="aria-pressed:bg-rose-600 aria-pressed:text-white"
                aria-pressed={v <= n}
                onClick={() => set(scores.map((x, j) => (i === j ? v : x)))}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
        {avg.toFixed(1)} / 5 · {avg >= 4 ? "Advance" : "Discuss"}
      </div>
    </section>
  )
}
