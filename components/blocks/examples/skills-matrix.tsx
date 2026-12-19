"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [cells, set] = useState([1, 2, 3, 1, 0, 2, 3, 1, 2])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Skills Matrix</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-300">
          people
        </span>
      </header>
      <p>Click a score to cycle 0–3</p>
      <div className="grid grid-cols-4 items-center gap-2">
        {["", "SQL", "UX", "Ops"].map((s) => (
          <b key={s}>{s}</b>
        ))}
        {["Paz", "Mel", "Lou"].map((n, i) => (
          <div className="contents" key={n}>
            <span>{n}</span>
            {cells.slice(i * 3, i * 3 + 3).map((v, j) => (
              <button
                key={j}
                style={{ backgroundColor: "rgba(16,185,129," + v / 4 + ")" }}
                onClick={() =>
                  set(cells.map((x, k) => (k === i * 3 + j ? (v + 1) % 4 : x)))
                }
              >
                {v}
              </button>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
