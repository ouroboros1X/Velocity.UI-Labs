"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [a, set] = useState([1, 3, 5, 2])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Work Breakdown</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
          workspace
        </span>
      </header>
      <p className="text-3xl font-semibold">
        {a.reduce((x, y) => x + y)} hours
      </p>
      {["Content", "Design"].map((s, i) => (
        <details key={i} open className="border-b py-2">
          <summary>
            {s} · {a[i * 2] + a[i * 2 + 1]}h
          </summary>
          {[i * 2, i * 2 + 1].map((k) => (
            <label
              className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
              key={k}
            >
              {["Draft", "Edit", "Mockup", "Polish"][k]}
              <input
                type="number"
                value={a[k]}
                onChange={(e) =>
                  set(
                    a.map((x, j) =>
                      k === j ? Math.max(0, +e.target.value) : x,
                    ),
                  )
                }
              />
            </label>
          ))}
        </details>
      ))}
    </section>
  )
}
