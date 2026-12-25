"use client"

import * as React from "react"

const SOURCES = [
  { id: 1, title: "Velocity MCP Guide", path: "/docs/guide/velocity-mcp" },
  { id: 2, title: "3D & WebGL Gallery", path: "/#components/3d" },
]

export function AiCitationsTray() {
  const [selected, setSelected] = React.useState(SOURCES[0])

  return (
    <div className="w-full max-w-sm space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs text-zinc-950 dark:text-zinc-50">
      <div className="flex gap-1.5">
        {SOURCES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelected(s)}
            className={`rounded-full px-2.5 py-1 font-mono text-[11px] ${selected.id === s.id ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "border border-zinc-200 dark:border-zinc-800 text-zinc-500"}`}
          >
            [{s.id}] {s.title}
          </button>
        ))}
      </div>
      <div className="rounded-xl bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-[11px] text-zinc-500">
        {selected.path}
      </div>
    </div>
  )
}
