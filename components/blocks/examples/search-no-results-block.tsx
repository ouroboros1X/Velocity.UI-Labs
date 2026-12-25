"use client"

import * as React from "react"
import { SearchX } from "lucide-react"

const SUGGESTIONS = ["3D Model Viewer", "Pricing Calculator", "Webhook Table", "Velocity MCP"]

export default function SearchNoResultsBlock({ variant = "Default" }: { variant?: string }) {
  const [query, setQuery] = React.useState("quantum-toaster")

  return (
    <section
      data-variant={variant}
      className="mx-auto flex w-full max-w-xl flex-col items-center rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-8 text-center text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-900 mb-3">
        <SearchX className="h-5 w-5 text-zinc-500" />
      </div>
      <h2 className="text-base font-semibold">No matches for “{query}”</h2>
      <p className="mt-1 text-xs text-zinc-500">Try a broader keyword or jump to one of these popular Velocity searches.</p>
      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setQuery(s)}
            className="rounded-full border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            {s}
          </button>
        ))}
      </div>
    </section>
  )
}
