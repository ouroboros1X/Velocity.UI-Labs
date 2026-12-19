"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [claims, set] = useState([32, 85])
  const sum = claims.reduce((s, n) => s + n, 0)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Expense Reimbursement
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-rose-700 dark:text-rose-300">
          people
        </span>
      </header>
      <form
        className="flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          set([...claims, Number(new FormData(e.currentTarget).get("amount"))])
          e.currentTarget.reset()
        }}
      >
        <input
          required
          name="amount"
          placeholder="Receipt USD"
          type="number"
          min="1"
        />
        <button className="bg-rose-600 text-white">Add receipt</button>
      </form>
      {claims.map((n, i) => (
        <div
          key={i}
          className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
        >
          ${n}
          <button onClick={() => set(claims.filter((_, j) => j !== i))}>
            Remove
          </button>
        </div>
      ))}
      <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
        Covered ${Math.min(200, sum)} · Out of pocket ${Math.max(0, sum - 200)}
      </div>
    </section>
  )
}
