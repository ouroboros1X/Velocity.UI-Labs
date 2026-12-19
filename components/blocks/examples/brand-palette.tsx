"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = ["#3f21be", "#cbf571", "#ff7043", "#18181b"]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <h2 className="text-xl font-semibold tracking-tight">Basis / Color standards</h2>
      <div className="flex my-6">
        {items.map((c, i) => (
          <button
            key={c}
            aria-label={c}
            className="h-44 flex-1 transition-all aria-pressed:flex-[3]"
            style={{ background: c }}
            aria-pressed={i === v}
            onClick={() => set(i)}
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono">
        <b>{items[v]}</b>RGB{" "}
        {items[v]
          .slice(1)
          .match(/../g)
          ?.map((n) => parseInt(n, 16))
          .join(" / ")}
      </div>
    </section>
  )
}
