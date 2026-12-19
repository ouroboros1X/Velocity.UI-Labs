"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const versions = [
    "Invite your team.",
    "Bring everyone together.",
    "Build together.",
  ]
  const [current, set] = useState(2),
    [preview, pick] = useState(0)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Revision Compare
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
          collaboration
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
          Current<p>{versions[current]}</p>
        </div>
        <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
          Preview<p>{versions[preview]}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
        {versions.map((v, i) => (
          <button
            key={v}
            className="aria-pressed:bg-emerald-600 aria-pressed:text-white"
            aria-pressed={preview === i}
            onClick={() => pick(i)}
          >
            v{i + 1}
          </button>
        ))}
        <button
          className="bg-emerald-600 text-white"
          onClick={() => set(preview)}
        >
          Restore preview
        </button>
      </div>
    </section>
  )
}
