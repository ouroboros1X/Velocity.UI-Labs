"use client"

import * as React from "react"
import { SlidersHorizontal, X } from "lucide-react"

const FACETS = {
  Status: ["Active", "Pending", "Archived"],
  Region: ["us-east-1", "eu-west-1", "ap-south-1"],
}

export function SheetFilterPanel() {
  const [open, setOpen] = React.useState(false)
  const [selected, setSelected] = React.useState<string[]>(["Active"])

  const toggle = (v: string) =>
    setSelected((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]))

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <div className="relative w-full max-w-sm rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filters
          <span className="rounded-full bg-zinc-900 dark:bg-zinc-100 px-1.5 py-0.5 text-[10px] text-white dark:text-zinc-900">
            {selected.length}
          </span>
        </button>
        {selected.length > 0 && (
          <button type="button" onClick={() => setSelected([])} className="text-xs text-zinc-500 hover:underline">
            Clear all
          </button>
        )}
      </div>

      {open && (
        <div className="mt-3 space-y-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">Refine Results</span>
            <button type="button" aria-label="Close filter panel" onClick={() => setOpen(false)}>
              <X className="h-3.5 w-3.5 text-zinc-500" />
            </button>
          </div>
          {Object.entries(FACETS).map(([group, opts]) => (
            <div key={group} className="space-y-1.5">
              <div className="text-[11px] font-medium text-zinc-500">{group}</div>
              <div className="flex flex-wrap gap-1.5">
                {opts.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggle(opt)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                      selected.includes(opt)
                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                        : "border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
