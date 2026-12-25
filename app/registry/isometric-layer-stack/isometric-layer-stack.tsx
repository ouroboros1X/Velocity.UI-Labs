"use client"

import * as React from "react"

const LAYERS = [
  { id: "ui", label: "Velocity UI Primitives", color: "border-emerald-500/50 bg-emerald-500/10" },
  { id: "mcp", label: "Velocity MCP Protocol", color: "border-sky-500/50 bg-sky-500/10" },
  { id: "tokens", label: "Design Token Engine", color: "border-amber-500/50 bg-amber-500/10" },
]

export function IsometricLayerStack() {
  const [expanded, setExpanded] = React.useState(false)

  return (
    <div className="flex w-full flex-col items-center gap-4 p-4">
      <div
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        onClick={() => setExpanded((e) => !e)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setExpanded((v) => !v)
        }}
        className="relative h-36 w-56 cursor-pointer"
        style={{ perspective: "800px" }}
      >
        {LAYERS.map((layer, idx) => (
          <div
            key={layer.id}
            style={{
              transform: `rotateX(52deg) rotateZ(-24deg) translateZ(${idx * (expanded ? 28 : 12)}px)`,
              zIndex: idx,
            }}
            className={`absolute inset-x-4 top-8 rounded-xl border px-4 py-3 text-center text-xs font-semibold backdrop-blur-sm transition-all duration-300 ${layer.color}`}
          >
            {layer.label}
          </div>
        ))}
      </div>
      <span className="text-[11px] text-zinc-500">Hover or click to expand 3D layers</span>
    </div>
  )
}
