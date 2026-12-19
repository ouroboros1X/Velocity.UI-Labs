"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState("A short draft.")
  const words = v.match(/\S+/g)?.length ?? 0
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Writing Metrics
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-rose-700 dark:text-rose-300">
          productivity
        </span>
      </header>
      <textarea
        aria-label="Draft"
        className="h-28 w-full rounded-lg border p-3"
        value={v}
        onChange={(e) => set(e.target.value)}
      />
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          words + " words",
          v.length + " chars",
          Math.ceil(words / 200) + " min",
        ].map((x) => (
          <div key={x} className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
            {x}
          </div>
        ))}
      </div>
    </section>
  )
}
