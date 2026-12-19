"use client"
import { useState } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [done, set] = useState([false, true, false]),
    [tab, change] = useState(false)
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Comment Inbox</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-violet-700 dark:text-violet-300">
          collaboration
        </span>
      </header>
      <button className="bg-violet-600 text-white" onClick={() => change(!tab)}>
        View {tab ? "open" : "resolved"} threads
      </button>
      {["Adjust the gutter", "Check contrast", "Try a shorter title"].map(
        (s, i) =>
          done[i] === tab ? (
            <div
              key={i}
              className="flex flex-wrap items-center justify-between gap-2 border-b py-3"
            >
              {s}
              <button
                onClick={() => set(done.map((v, j) => (i === j ? !v : v)))}
              >
                {tab ? "Reopen" : "Resolve"}
              </button>
            </div>
          ) : null,
      )}
      <p>{done.filter((x) => x === tab).length} threads</p>
    </section>
  )
}
