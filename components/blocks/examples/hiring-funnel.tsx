"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [steps, set] = useState([0, 1, 0, 2])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Hiring Funnel</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300">
          people
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-3">
        {["Screen", "Interview", "Offer"].map((s, i) => (
          <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900" key={s}>
            {s} · {steps.filter((n) => n === i).length}
            {steps.map((n, j) =>
              n === i ? (
                <div
                  key={j}
                  className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
                >
                  {["Nia", "Tia", "Aya", "Kit"][j]}
                  <button
                    onClick={() =>
                      set(steps.map((v, k) => (j === k ? v + 1 : v)))
                    }
                  >
                    {i === 2 ? "Hire" : "Advance"}
                  </button>
                </div>
              ) : null,
            )}
          </div>
        ))}
      </div>
      <p>Hired {steps.filter((n) => n === 3).length}</p>
    </section>
  )
}
