"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [rows, set] = useState([
    ["Start", "Pairing"],
    ["Keep", "Demos"],
  ])
  const tags = ["Start", "Stop", "Keep"]
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Retro Canvas</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          collaboration
        </span>
      </header>
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          set([
            ...rows,
            ["Start", String(new FormData(e.currentTarget).get("idea"))],
          ])
          e.currentTarget.reset()
        }}
      >
        <input name="idea" required placeholder="Idea" />
        <button>Add</button>
      </form>
      <div className="grid gap-3 sm:grid-cols-3">
        {tags.map((t) => (
          <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900" key={t}>
            <b>{t}</b>
            {rows.map(([k, v], i) =>
              k === t ? (
                <div className="my-2 break-all" key={i}>
                  {v}
                  <select
                    aria-label="Move"
                    value={k}
                    onChange={(e) =>
                      set(
                        rows.map((x, j) => (i === j ? [e.target.value, v] : x)),
                      )
                    }
                  >
                    {tags.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              ) : null,
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
