"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState("")
  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Plan a launch</h2>
          <input
            type="date"
            aria-label="Release date"
            value={v}
            className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white bg-transparent mt-4"
            onChange={(e) => set(e.target.value)}
          />
        </div>
        <aside className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900">
          <span className="text-3xl font-semibold tracking-tight sm:text-5xl">
            {v ? Math.max(0, Math.ceil((Date.parse(v + "T00:00:00") - Date.now()) / 86400000)) : "—"}
          </span>
          <p>days to release</p>
        </aside>
      </div>
    </section>
  )
}
