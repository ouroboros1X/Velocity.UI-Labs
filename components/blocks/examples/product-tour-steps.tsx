"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [step, set] = useState(0)
  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <b>Orbit / Quick tour</b>
          <span>0{step + 1} of 03</span>
        </div>
        <div className="my-8 flex h-36 items-center justify-center gap-4">
          {["A", "B", "C"].map((s, n) => (
            <div
              key={s}
              style={{
                transform:
                  "translateY(" +
                  [0, 20 * n - 20, -15][step] +
                  "px) rotate(" +
                  [n * 12 - 12, 0, 0][step] +
                  "deg)",
              }}
              className="grid size-16 place-items-center rounded-xl bg-indigo-600 text-white transition-transform"
            >
              {step === 2 ? "✓" : s}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight">
            {["Collect ideas", "Order by priority", "Publish your board"][step]}
          </h3>
          <button
            className="rounded-full bg-zinc-950 px-4 py-2 text-sm text-white dark:bg-white dark:text-zinc-950"
            onClick={() => set((step + 1) % 3)}
          >
            {step === 2 ? "Replay" : "Next step →"}
          </button>
        </div>
      </div>
    </section>
  )
}
