"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [votes, set] = useState([1, 0, 0])
  const left = 5 - votes.reduce((a, b) => a + b)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Idea Ballot</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
          collaboration
        </span>
      </header>
      <b>{left} votes left</b>
      {votes.map((n, i) => (
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
          key={i}
        >
          {["Hack day", "Guest talk", "Workshop"][i]}
          <progress max={5} value={n} />
          <div className="flex flex-wrap items-center gap-2">
            <button
              disabled={!n}
              onClick={() => set(votes.map((v, j) => v - Number(i === j)))}
            >
              −
            </button>
            {n}
            <button
              disabled={!left}
              onClick={() => set(votes.map((v, j) => v + Number(i === j)))}
            >
              +
            </button>
          </div>
        </div>
      ))}
    </section>
  )
}
