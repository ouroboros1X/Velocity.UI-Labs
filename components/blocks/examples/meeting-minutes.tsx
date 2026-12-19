"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [notes, set] = useState("Review launch\n! Send recap\n! Book room")
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Meeting Minutes
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-rose-700 dark:text-rose-300">
          collaboration
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        <label>
          Prefix actions with !
          <textarea
            className="block h-36 w-full rounded-xl border p-2"
            value={notes}
            onChange={(e) => set(e.target.value)}
          />
        </label>
        <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
          <b>Actions</b>
          {notes
            .split("\n")
            .filter((x) => x.startsWith("!"))
            .map((x, i) => (
              <label className="block break-all" key={i + x}>
                <input type="checkbox" /> {x.slice(1)}
              </label>
            ))}
        </div>
      </div>
    </section>
  )
}
