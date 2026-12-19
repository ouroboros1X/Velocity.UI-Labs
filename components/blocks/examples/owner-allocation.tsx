"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [a, set] = useState([0, 0, 1, 2])
  const names = ["Tim", "Jo", "Ari"]
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Owner Allocation
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300">
          workspace
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-3">
        {names.map((n, i) => (
          <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900" key={n}>
            {n}
            <p className="text-3xl font-semibold">
              {a.filter((j) => j === i).length}
            </p>
          </div>
        ))}
      </div>
      {a.map((v, i) => (
        <label
          key={i}
          className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
        >
          Ticket #{402 + i}
          <select
            value={v}
            onChange={(e) =>
              set(a.map((x, j) => (j === i ? +e.target.value : x)))
            }
          >
            {names.map((n, k) => (
              <option value={k} key={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      ))}
    </section>
  )
}
