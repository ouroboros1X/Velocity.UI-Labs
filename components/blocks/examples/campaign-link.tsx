"use client"

import { useState } from "react"

export default function Demo({ variant = "Default" }: { variant?: string }) {
  const [v, set] = useState(["social", "summer"])

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 bg-white p-5 text-zinc-950 sm:p-9 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 [&_button]:cursor-pointer [&_button:hover]:opacity-80 [&_input]:accent-indigo-500"
    >
      <p className="font-mono text-xs uppercase tracking-widest opacity-70">Campaign tracking</p>
      <div className="grid gap-5 sm:grid-cols-2 my-5">
        <select
          aria-label="Source"
          className="rounded-2xl bg-zinc-100 p-5 dark:bg-zinc-900"
          value={v[0]}
          onChange={(e) => set([e.target.value, v[1]])}
        >
          {["social", "email", "partner"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <input
          aria-label="Campaign name"
          className="rounded-full border px-4 py-2 text-sm aria-pressed:bg-indigo-600 aria-pressed:text-white bg-transparent"
          value={v[1]}
          onChange={(e) => set([v[0], e.target.value])}
        />
      </div>
      <code className="block break-all">
        https://example.com/?{new URLSearchParams({ utm_source: v[0], utm_campaign: v[1] }).toString()}
      </code>
    </section>
  )
}
