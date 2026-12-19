"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(18)

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs uppercase tracking-widest opacity-70">Journal / 08</span>
        <label>
          Type {v}px{" "}
          <input type="range" min="14" max="32" value={v} onChange={(e) => set(+e.target.value)} />
        </label>
      </header>
      <article className="font-serif max-w-[45ch] mx-auto py-8" style={{ fontSize: v }}>
        <h2 className="mb-5 text-3xl">A quieter city</h2>At dawn, the streets belong to bakers and cyclists.
        Before the first bus rolls past the square, the air smells of rye and wet stone.
      </article>
    </section>
  )
}
