"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [x, set] = useState(26)
  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-tr from-red-600 via-orange-400 to-yellow-200 text-black">
        <h2 className="text-6xl font-black italic">OZONE</h2>
        <div
          style={{ width: 100 - x + "%" }}
          className="absolute inset-y-0 right-0 overflow-hidden bg-zinc-900 text-white"
        >
          <span className="absolute right-5 top-6 whitespace-nowrap font-mono">DROP 08 / 24</span>
        </div>
      </div>
      <label className="mt-5 flex flex-wrap items-center justify-between gap-3">
        Drag to reveal
        <input className="w-1/2" type="range" value={x} onChange={(e) => set(+e.target.value)} />
        {x}%
      </label>
    </section>
  )
}
