"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(0)
  const items = ["APA", "MLA", "Chicago"]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <b>Cite this article</b>
        <select
          aria-label="Citation format"
          className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white bg-transparent"
          value={v}
          onChange={(e) => set(+e.target.value)}
        >
          {items.map((s, i) => (
            <option key={s} value={i}>
              {s}
            </option>
          ))}
        </select>
      </header>
      {[
        [
          "Gray, I. (2024). Public space. Lane.",
          "Gray, Ida. Public Space. Lane, 2024.",
          "Gray, Ida. 2024. Public Space. London: Lane.",
        ][v],
      ].map((c) => (
        <div key={c}>
          <p className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900 font-serif my-6">{c}</p>
          <a
            className="underline"
            download="reference.txt"
            href={"data:text/plain," + encodeURIComponent(c)}
          >
            Download {items[v]} citation ↓
          </a>
        </div>
      ))}
    </section>
  )
}
