"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [a, set] = useState([
    ["Respond to client"],
    ["Plan launch"],
    ["Order lunch"],
    ["Extra sync"],
  ])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Task Quadrants</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
          productivity
        </span>
      </header>
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          const d = new FormData(e.currentTarget)
          const i = (d.has("u") ? 0 : 1) + (d.has("i") ? 0 : 2)
          set(a.map((v, j) => (j === i ? [...v, String(d.get("task"))] : v)))
          e.currentTarget.reset()
        }}
      >
        <input required name="task" placeholder="Task" />
        <label>
          <input type="checkbox" name="u" />
          Urgent
        </label>
        <label>
          <input type="checkbox" name="i" />
          Important
        </label>
        <button>Add</button>
      </form>
      <div className="grid gap-3 sm:grid-cols-2">
        {a.map((v, i) => (
          <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900" key={i}>
            <b>{["Do", "Plan", "Delegate", "Drop"][i]}</b>
            {v.map((x, j) => (
              <p className="break-all" key={j}>
                {x}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
