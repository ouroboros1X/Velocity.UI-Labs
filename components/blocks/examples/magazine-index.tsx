"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(false)
  const items = ["Cloud studies", "Studio visits", "Material futures"]

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="bg-lime-200 text-black p-7">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <b>FIELDWORK</b>
          <button className="underline" onClick={() => set(!v)}>
            {v ? "Cover" : "Contents"}
          </button>
        </header>
        {v ? (
          items.map((s, i) => (
            <p
              key={s}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-black py-5"
            >
              {s}
              <span>{i * 12 + 4}</span>
            </p>
          ))
        ) : (
          <h2 className="py-12 text-6xl font-bold tracking-tighter">Issue 14.</h2>
        )}
        <p className="font-mono text-xs uppercase tracking-widest opacity-70 mt-5">Summer edition</p>
      </div>
    </section>
  )
}
