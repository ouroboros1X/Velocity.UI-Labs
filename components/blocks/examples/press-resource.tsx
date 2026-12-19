"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = [
    "Echo makes modular furniture.",
    "Founded in Leeds in 2018, Echo designs modular furniture for evolving homes and small workspaces.",
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Echo / Press kit</h2>
        <button
          className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white"
          onClick={() => set(1 - v)}
        >
          {v ? "Short" : "Full"} bio
        </button>
      </header>
      <blockquote className="text-2xl font-serif py-8">{items[v]}</blockquote>
      <a
        download="echo-bio.txt"
        href={"data:text/plain," + encodeURIComponent(items[v])}
        className="rounded-full bg-zinc-950 px-4 py-2 text-sm text-white dark:bg-white dark:text-zinc-950"
      >
        Download biography ↓
      </a>
    </section>
  )
}
