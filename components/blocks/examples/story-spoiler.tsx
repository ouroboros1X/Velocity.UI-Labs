"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(false)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <p className="font-mono text-xs uppercase tracking-widest opacity-70">Film review · 4/5</p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl my-5">The Last Crossing</h2>
      <p>A patient study of homecoming and unfinished letters.</p>
      <details
        className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900 mt-6"
        open={v}
        onToggle={(e) => set(e.currentTarget.open)}
      >
        <summary className="cursor-pointer">{v ? "Hide ending" : "Read ending · Spoiler"}</summary>
        <p className="mt-3">
          The final boat carries no passengers. We learn that the narrator was the island itself.
        </p>
      </details>
    </section>
  )
}
