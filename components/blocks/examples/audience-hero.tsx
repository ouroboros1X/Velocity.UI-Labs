"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [i, set] = useState(0)
  const roles = ["Design", "Engineering", "Operations"]
  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <b>Relay®</b>
        <span className="font-mono text-xs uppercase tracking-widest opacity-70">Built for your team</span>
      </header>
      <div className="py-12 text-center">
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {roles.map((r, n) => (
            <button
              key={r}
              aria-pressed={i === n}
              onClick={() => set(n)}
              className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white"
            >
              {r}
            </button>
          ))}
        </div>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          {["From canvas to code.", "Ship smaller changes.", "See every handoff."][i]}
        </h2>
        <p className="mt-5 opacity-70">
          {
            [
              "Share prototypes with developers in one click.",
              "Review pull requests alongside live previews.",
              "Track approvals and spot project delays early.",
            ][i]
          }
        </p>
      </div>
      <div className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900 flex flex-wrap items-center justify-between gap-3">
        <span>Included integrations</span>
        <b>{["Figma · Sketch", "GitHub · GitLab", "Jira · Slack"][i]}</b>
      </div>
    </section>
  )
}
