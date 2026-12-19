"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(["Ash", "Cloudline", "Machinery", "Late train"])

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid rounded-xl bg-rose-600 text-white place-items-center min-h-36 text-5xl font-black italic">
          MIX 01
        </div>
        <div>
          {v.map((s, i) => (
            <div key={s} className="flex flex-wrap items-center justify-between gap-3 py-4 border-b">
              {i + 1} · {s}
              <button
                aria-label={"Move " + s + " up"}
                disabled={!i}
                className="disabled:opacity-25"
                onClick={() => {
                  const next = [...v]
                  next.splice(i, 1)
                  next.splice(i - 1, 0, s)
                  set(next)
                }}
              >
                ↑
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
