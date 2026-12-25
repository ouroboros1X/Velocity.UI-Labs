"use client"

import * as React from "react"

const PAIRS = [
  { name: "Emerald", bg: "#059669", fg: "#ffffff", ratio: "4.52:1", level: "AA" },
  { name: "Obsidian", bg: "#09090b", fg: "#fafafa", ratio: "19.5:1", level: "AAA" },
  { name: "Amber", bg: "#f59e0b", fg: "#09090b", ratio: "9.41:1", level: "AAA" },
]

export function SwatchContrastChip() {
  const [idx, setIdx] = React.useState(1)
  const active = PAIRS[idx]

  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div style={{ backgroundColor: active.bg, color: active.fg }} className="flex items-center justify-between rounded-xl p-3 text-xs font-semibold">
        <span>{active.name} Surface</span>
        <span className="font-mono">{active.ratio} · {active.level}</span>
      </div>
      <div className="flex gap-1.5">
        {PAIRS.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onClick={() => setIdx(i)}
            className={`flex-1 rounded-lg py-1 text-[11px] font-medium ${i === idx ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200 dark:border-zinc-800 text-zinc-500"}`}
          >
            {p.name}
          </button>
        ))}
      </div>
    </div>
  )
}
