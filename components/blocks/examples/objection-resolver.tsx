"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [i, set] = useState(0)
  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest opacity-70">Before you switch</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl my-4">
            What’s holding you back?
          </h2>
          {["Moving my data", "Training the team", "Being locked in"].map((t, n) => (
            <button
              key={t}
              className="flex flex-wrap items-center justify-between gap-3 w-full border-b py-3 aria-pressed:text-indigo-500"
              aria-pressed={i === n}
              onClick={() => set(n)}
            >
              {t}
              <span>↗</span>
            </button>
          ))}
        </div>
        <aside className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900 flex flex-col justify-between">
          <span className="font-mono text-xs uppercase tracking-widest opacity-70">Promise 0{i + 1}</span>
          <h3 className="text-xl font-semibold tracking-tight my-6">
            {
              ["Bring your existing CSV files.", "Get an onboarding session.", "Export your data anytime."][
                i
              ]
            }
          </h3>
          <p>
            {
              [
                "We map fields before you commit changes.",
                "Every seat includes live training.",
                "Download a complete archive before you leave.",
              ][i]
            }
          </p>
        </aside>
      </div>
    </section>
  )
}
