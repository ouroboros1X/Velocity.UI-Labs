"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState([50, 30, 20])
  const items = ["Voice", "Music", "Ambience"]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <h2 className="text-xl font-semibold tracking-tight">Mix ratios</h2>
      <div className="my-6 flex h-10 rounded-lg overflow-hidden bg-zinc-200">
        {items.map((s, i) => (
          <i
            key={s}
            style={{
              width: (100 * v[i]) / (v.reduce((a, b) => a + b) || 1) + "%",
              background: ["#6366f1", "#2dd4bf", "#fb923c"][i],
            }}
          />
        ))}
      </div>
      {items.map((s, i) => (
        <label className="flex flex-wrap items-center justify-between gap-3 py-3" key={s}>
          {s}
          <input
            type="range"
            value={v[i]}
            onChange={(e) => set(v.map((x, n) => (i === n ? +e.target.value : x)))}
          />
          {v[i]}
        </label>
      ))}
    </section>
  )
}
