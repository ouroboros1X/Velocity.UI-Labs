"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [a, set] = useState([240, 310])
  const total = a.reduce((x, y) => x + y, 0)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Goal Milestones
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          productivity
        </span>
      </header>
      <p className="text-3xl font-semibold">{total} / 2000 words</p>
      <progress value={total} max={2000} className="w-full" />
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          set([...a, Number(new FormData(e.currentTarget).get("n"))])
          e.currentTarget.reset()
        }}
      >
        <input
          type="number"
          min="1"
          required
          name="n"
          placeholder="New words"
        />
        <button>Log</button>
        <button type="button" onClick={() => set(a.slice(0, -1))}>
          Undo
        </button>
      </form>
      <p>{total >= 2000 ? "Goal met" : a.length + " sessions"}</p>
    </section>
  )
}
