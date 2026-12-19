"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(45)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="bg-stone-100 flex justify-center gap-2 py-14 rounded-xl">
        {[0, 1, 2].map((n) => (
          <i
            key={n}
            className="h-32 w-12 border-2 border-black"
            style={{
              background: "rgba(0,0,0," + v / 100 + ")",
              borderRadius: v / 2,
              transform: "rotate(" + (n - 1) * v * 0.2 + "deg)",
            }}
          />
        ))}
      </div>
      <label className="flex flex-wrap items-center justify-between gap-3 mt-5">
        Wireframe
        <input type="range" value={v} onChange={(e) => set(+e.target.value)} />
        Final mark
      </label>
    </section>
  )
}
