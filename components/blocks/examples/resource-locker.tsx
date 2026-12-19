"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [a, set] = useState(["", "Mo", ""]),
    [who, pick] = useState("Jo")
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Resource Locker
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">
          workspace
        </span>
      </header>
      <label className="flex flex-wrap items-center justify-between gap-2 border-b py-3">
        Borrower
        <select value={who} onChange={(e) => pick(e.target.value)}>
          <option>Mo</option>
          <option>Jo</option>
          <option>Al</option>
        </select>
      </label>
      <div className="grid gap-3 sm:grid-cols-3">
        {a.map((n, i) => (
          <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900" key={i}>
            <b>{["Camera", "Tripod", "Mic"][i]}</b>
            <p>{n || "Available"}</p>
            <button
              disabled={!!n && n !== who}
              onClick={() =>
                set(a.map((x, j) => (j === i ? (n ? "" : who) : x)))
              }
            >
              {n ? (n === who ? "Return" : "In use") : "Borrow"}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
