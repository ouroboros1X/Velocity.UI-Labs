"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(52)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <b>Atlas Sans</b>
        <label>
          {v}px{" "}
          <input
            aria-label="Sample size"
            type="range"
            min="18"
            max="120"
            value={v}
            onChange={(e) => set(+e.target.value)}
          />
        </label>
      </div>
      <div className="my-6 border-y py-8 tracking-tighter break-words" style={{ fontSize: v }}>
        Form follows function.
      </div>
      <p className="font-mono text-xs uppercase tracking-widest opacity-70">Regular 400 · Latin</p>
    </section>
  )
}
