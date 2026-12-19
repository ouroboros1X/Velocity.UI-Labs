"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const hours = [34, 41, 27]
  const [status, set] = useState(["Pending", "Pending", "Pending"])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">
          Timesheet Review
        </h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300">
          people
        </span>
      </header>
      <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
        Approved hours{" "}
        <b className="text-3xl font-semibold">
          {hours.reduce((s, n, i) => s + (status[i] === "Approve" ? n : 0), 0)}
        </b>
      </div>
      {hours.map((n, i) => (
        <div
          key={i}
          className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
        >
          {["Felix", "Andy", "Jane"][i]} · {n}h
          <div className="flex flex-wrap items-center gap-2">
            {["Approve", "Return"].map((v) => (
              <button
                key={v}
                className="aria-pressed:bg-violet-600 aria-pressed:text-white"
                aria-pressed={status[i] === v}
                onClick={() => set(status.map((x, j) => (j === i ? v : x)))}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
