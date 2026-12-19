"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState("")
  const items = [
    ["00:15", "We built the first prototype by hand."],
    ["02:42", "The studio was a converted factory."],
    ["04:16", "Prototypes became products."],
  ]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Episode 31 · Transcript</h2>
        <input
          aria-label="Search transcript"
          placeholder="Find a phrase"
          value={v}
          onChange={(e) => set(e.target.value)}
          className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white bg-transparent"
        />
      </header>
      {items.map(([t, s]) => (
        <p
          key={t}
          className="mt-5 border-l-2 pl-4"
          style={{ opacity: s.toLowerCase().includes(v.toLowerCase()) ? 1 : 0.3 }}
        >
          <time className="font-mono text-xs uppercase tracking-widest opacity-70">{t}</time>
          <br />
          {s}
        </p>
      ))}
    </section>
  )
}
