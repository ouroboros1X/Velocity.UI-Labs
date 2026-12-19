"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [queue, set] = useState(["Maya", "Niko", "Lin", "Ben"])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Standup Round</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-300">
          collaboration
        </span>
      </header>
      {queue.length ? (
        <>
          <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
            Speaking<p className="text-3xl font-semibold">{queue[0]}</p>Up next
            · {queue.slice(1).join(", ") || "Nobody"}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={() => set(queue.slice(1))}>Finished</button>
            <button onClick={() => set([...queue.slice(1), queue[0]])}>
              Speak later
            </button>
          </div>
        </>
      ) : (
        <button onClick={() => set(["Maya", "Niko", "Lin", "Ben"])}>
          New round
        </button>
      )}
    </section>
  )
}
