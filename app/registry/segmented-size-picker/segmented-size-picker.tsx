"use client"

import * as React from "react"

const SIZES = [
  { id: "xs", label: "XS", pad: "p-2", text: "text-[11px]" },
  { id: "sm", label: "SM", pad: "p-3", text: "text-xs" },
  { id: "md", label: "MD", pad: "p-4", text: "text-sm" },
  { id: "lg", label: "LG", pad: "p-5", text: "text-base" },
  { id: "xl", label: "XL", pad: "p-6", text: "text-lg" },
] as const

export function SegmentedSizePicker() {
  const [size, setSize] = React.useState<(typeof SIZES)[number]["id"]>("md")
  const active = SIZES.find((s) => s.id === size) ?? SIZES[2]

  return (
    <div className="w-full max-w-sm space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-500">Density Scale</span>
        <span className="font-mono text-xs font-semibold">{active.label}</span>
      </div>
      <div role="radiogroup" aria-label="Component size" className="grid grid-cols-5 gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1">
        {SIZES.map((s) => (
          <button
            key={s.id}
            type="button"
            role="radio"
            aria-checked={size === s.id}
            onClick={() => setSize(s.id)}
            className={`rounded-lg py-1.5 text-xs font-medium transition ${
              size === s.id
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm"
                : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className={`rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 text-center font-medium transition-all ${active.pad} ${active.text}`}>
        Preview Surface ({active.label})
      </div>
    </div>
  )
}
