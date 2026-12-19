"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(1)
  const items = [
    "from-indigo-600",
    "from-orange-400",
    "from-sky-300",
    "from-rose-600",
    "from-purple-500",
    "from-green-700",
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className={"aspect-square bg-gradient-to-br to-black p-5 text-white " + items[v]}>
          Negative / 0{v + 1}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {items.map((c, i) => (
            <button
              key={c}
              className={
                "min-h-16 bg-gradient-to-tr to-black text-white aria-pressed:ring-2 ring-blue-500 " + c
              }
              onClick={() => set(i)}
              aria-pressed={i === v}
            >
              0{i + 1}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
