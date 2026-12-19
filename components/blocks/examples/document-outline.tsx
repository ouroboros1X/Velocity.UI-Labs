"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [a, set] = useState([0, 1, 1, 0])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Document Outline
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-300">
          workspace
        </span>
      </header>
      {a.map((n, i) => (
        <div
          key={i}
          className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
        >
          <span style={{ paddingLeft: n * 18 }}>
            {["Overview", "Scope", "Constraints", "Notes"][i]}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              disabled={!n}
              onClick={() => set(a.map((x, j) => x - Number(i === j)))}
            >
              ←
            </button>
            <button
              disabled={n === 3}
              onClick={() => set(a.map((x, j) => x + Number(i === j)))}
            >
              →
            </button>
          </div>
        </div>
      ))}
    </section>
  )
}
