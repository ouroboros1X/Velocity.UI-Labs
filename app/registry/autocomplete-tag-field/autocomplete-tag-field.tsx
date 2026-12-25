"use client"

import * as React from "react"
import { X } from "lucide-react"

const SUGGESTIONS = ["react", "typescript", "tailwindcss", "webgl", "threejs", "accessibility", "mcp"]

export function AutocompleteTagField() {
  const [tags, setTags] = React.useState<string[]>(["react", "typescript"])
  const [query, setQuery] = React.useState("")

  const options = SUGGESTIONS.filter((s) => !tags.includes(s) && s.toLowerCase().includes(query.toLowerCase()))

  const add = (tag: string) => {
    const clean = tag.trim()
    if (clean && !tags.includes(clean)) setTags((t) => [...t, clean])
    setQuery("")
  }

  return (
    <div className="w-full max-w-sm space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-2">
        {tags.map((t) => (
          <span key={t} className="inline-flex items-center gap-1 rounded-md bg-zinc-900 dark:bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-white dark:text-zinc-900">
            {t}
            <button type="button" aria-label={`Remove ${t}`} onClick={() => setTags((p) => p.filter((x) => x !== t))}>
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (query.trim() || options[0])) {
              e.preventDefault()
              add(query.trim() || options[0])
            } else if (e.key === "Backspace" && !query && tags.length) {
              setTags((p) => p.slice(0, -1))
            }
          }}
          placeholder="Add tag..."
          aria-label="Add tag"
          className="min-w-[80px] flex-1 bg-transparent text-xs outline-none placeholder:text-zinc-400"
        />
      </div>
      {options.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => add(opt)}
              className="rounded-full border border-zinc-200 dark:border-zinc-800 px-2.5 py-0.5 text-[11px] text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              + {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
