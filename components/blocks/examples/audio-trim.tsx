"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState([8, 45])

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Trim sample</h2>
        <output>{v[1] - v[0]} seconds</output>
      </header>
      <div className="flex gap-1 items-center h-32">
        {Array.from({ length: 60 }, (_, i) => (
          <i
            key={i}
            className={"rounded-full flex-1 " + (i >= v[0] && i < v[1] ? "bg-indigo-500" : "bg-zinc-400")}
            style={{ height: 10 + Math.abs(Math.sin(i * 1.3)) * 70 }}
          />
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {["Start", "End"].map((s, i) => (
          <label key={s}>
            {s} · {v[i]}s
            <input
              type="range"
              className="block w-full"
              min={i ? v[0] + 1 : 0}
              max={i ? 60 : v[1] - 1}
              value={v[i]}
              onChange={(e) => set(v.map((x, n) => (n === i ? +e.target.value : x)))}
            />
          </label>
        ))}
      </div>
    </section>
  )
}
