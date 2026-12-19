"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [q, set] = useState("")
  const firms = [
    ["Axis", "Brand", "June"],
    ["Column", "Strategy", "August"],
    ["Nook", "Brand", "May"],
    ["Leaf", "Research", "July"],
  ]
  const results = firms.filter((f) => f.join(" ").toLowerCase().includes(q.toLowerCase()))
  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Find a certified studio</h2>
        <input
          aria-label="Filter studios"
          placeholder="Name, skill or month"
          className="rounded-xl border bg-transparent p-3"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 mt-6">
        {results.map(([name, skill, date]) => (
          <article className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900" key={name}>
            <b className="text-xl font-semibold tracking-tight">{name}</b>
            <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
              <span>{skill}</span>
              <small>Available in {date}</small>
            </div>
          </article>
        ))}
      </div>
      {!results.length && (
        <button
          className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white"
          onClick={() => set("")}
        >
          No results · Clear search
        </button>
      )}
    </section>
  )
}
