"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [log, set] = useState([["Keep beta closed", "Pending audit"]])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Decision Journal
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
          workspace
        </span>
      </header>
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          const d = new FormData(e.currentTarget)
          set([[String(d.get("what")), String(d.get("why"))], ...log])
          e.currentTarget.reset()
        }}
      >
        <input required name="what" placeholder="Decision" />
        <input required name="why" placeholder="Reason" />
        <button className="bg-emerald-600 text-white">Record</button>
      </form>
      {log.map(([a, b], i) => (
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
          key={i}
        >
          <div className="break-all">
            <strong>{a}</strong>
            <p>{b}</p>
          </div>
          <button onClick={() => set(log.filter((_, j) => j !== i))}>
            Reverse
          </button>
        </div>
      ))}
    </section>
  )
}
