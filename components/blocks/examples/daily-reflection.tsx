"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [i, set] = useState(0),
    [notes, save] = useState(Array<string>(5).fill(""))
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Daily Reflection
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
          productivity
        </span>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((n, j) => (
          <button
            key={n}
            className="aria-pressed:bg-emerald-600 aria-pressed:text-white"
            aria-pressed={i === j}
            onClick={() => set(j)}
          >
            {n}
            {notes[j] ? " •" : ""}
          </button>
        ))}
      </div>
      <textarea
        className="mt-4 h-32 w-full rounded-xl border p-3"
        placeholder="How did today feel?"
        value={notes[i]}
        onChange={(e) =>
          save(notes.map((v, j) => (i === j ? e.target.value : v)))
        }
      />
      <p>{notes.filter(Boolean).length} days recorded</p>
    </section>
  )
}
