"use client"
import { useState, useEffect } from "react"
export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [i, set] = useState(0),
    [t, time] = useState(60),
    [run, start] = useState(false)
  useEffect(() => {
    if (!run || !t) return
    const id = setTimeout(() => time(t - 1), 1000)
    return () => clearTimeout(id)
  }, [run, t])
  return (
    <section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-7 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button]:py-2 [&_button:hover]:opacity-75 [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_input]:min-w-0 [&_select]:border [&_select]:rounded-lg [&_select]:p-2 [&_select]:bg-white dark:[&_select]:bg-zinc-900">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight">Agenda Timer</h2>
        <span className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
          scheduling
        </span>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="grid gap-2">
          {["Intro", "Debate", "Wrap"].map((v, k) => (
            <button
              className="aria-pressed:bg-amber-600 aria-pressed:text-white"
              aria-pressed={i === k}
              key={v}
              onClick={() => {
                set(k)
                time([60, 300, 90][k])
                start(false)
              }}
            >
              {v}
            </button>
          ))}
        </div>
        <div className="rounded-xl bg-zinc-100 p-4 dark:bg-zinc-900">
          <p className="text-3xl font-semibold">{t ? t + "s" : "Time up"}</p>
          <button disabled={!t} onClick={() => start(!run)}>
            {run ? "Pause" : "Start"}
          </button>
        </div>
      </div>
    </section>
  )
}
