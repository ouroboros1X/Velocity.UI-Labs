"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(-1)
  const items = ["Local architecture", "Wild gardens", "Night markets"]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <p className="font-mono text-xs uppercase tracking-widest opacity-70">Reader poll</p>
      <h2 className="text-xl font-semibold tracking-tight mt-2 mb-5">What should we cover next?</h2>
      {items.map((s, i) => (
        <button
          key={s}
          className="relative my-2 w-full rounded-xl border p-4 text-left overflow-hidden"
          onClick={() => set(i)}
          aria-pressed={i === v}
        >
          <i
            className="absolute inset-y-0 left-0 bg-sky-400/30"
            style={{ width: v < 0 ? 0 : [45, 32, 22][i] + Number(i === v) + "%" }}
          />
          <span className="relative flex flex-wrap items-center justify-between gap-3">
            {s}
            <b>{v < 0 ? "+" : [45, 32, 22][i] + Number(i === v) + "%"}</b>
          </span>
        </button>
      ))}
      <small>{v < 0 ? "Choose one" : "100 votes · Change your selection anytime"}</small>
    </section>
  )
}
