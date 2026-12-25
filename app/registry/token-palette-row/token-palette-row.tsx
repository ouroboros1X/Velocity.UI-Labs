"use client"

import * as React from "react"

const TOKENS = [
  { name: "--vel-emerald", hex: "#10b981" },
  { name: "--vel-sky", hex: "#0ea5e9" },
  { name: "--vel-amber", hex: "#f59e0b" },
  { name: "--vel-rose", hex: "#f43f5e" },
]

export function TokenPaletteRow() {
  const [copied, setCopied] = React.useState<string | null>(null)

  return (
    <div className="w-full max-w-sm space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs text-zinc-950 dark:text-zinc-50">
      <div className="flex gap-2">
        {TOKENS.map((t) => (
          <button
            key={t.name}
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(t.hex)
              setCopied(t.hex)
            }}
            aria-label={`Copy ${t.name}`}
            style={{ backgroundColor: t.hex }}
            className="h-9 flex-1 rounded-xl shadow-sm transition hover:scale-105"
          />
        ))}
      </div>
      <div className="text-center font-mono text-[11px] text-zinc-500">
        {copied ? `Copied ${copied}` : "Click any token swatch to copy hex"}
      </div>
    </div>
  )
}
