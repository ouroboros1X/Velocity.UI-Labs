"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [i, set] = useState(0)
  const controls = [
    ["Encrypted storage", "Key rotation", "12 May"],
    ["Access policies", "Role reviews", "21 June"],
    ["Recovery drills", "Backup checks", "09 July"],
  ]
  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <h2 className="text-xl font-semibold tracking-tight">Security at Northstar</h2>
      <div className="flex gap-4 overflow-auto my-5">
        {["Data", "Identity", "Resilience"].map((v, n) => (
          <button
            className="border-b-2 border-transparent py-2 aria-pressed:border-current"
            key={v}
            aria-pressed={n === i}
            onClick={() => set(n)}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {controls[i].slice(0, 2).map((v) => (
          <div key={v} className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900">
            <p className="font-mono text-xs uppercase tracking-widest opacity-70">✓ Reviewed</p>
            <p className="text-xl font-semibold tracking-tight mt-6">{v}</p>
          </div>
        ))}
      </div>
      <small className="block mt-4">Last internal review · {controls[i][2]}</small>
    </section>
  )
}
