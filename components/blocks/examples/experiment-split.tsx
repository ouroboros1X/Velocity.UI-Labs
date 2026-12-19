"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [split, set] = useState(30)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Experiment Split
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300">
          workspace
        </span>
      </header>
      <div className="flex h-16 overflow-hidden rounded-xl bg-slate-400">
        <div className="bg-blue-600" style={{ width: split + "%" }} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
        Variant A · {split * 100}
        <strong>10k visits</strong>Control · {(100 - split) * 100}
      </div>
      <input
        className="w-full"
        aria-label="Variant percentage"
        type="range"
        value={split}
        onChange={(e) => set(+e.target.value)}
      />
      <button onClick={() => set(50)}>Balance traffic</button>
    </section>
  )
}
