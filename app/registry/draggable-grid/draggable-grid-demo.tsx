"use client"

import { DraggableGrid } from "@/components/spectrumui/draggable-grid"

const tiles = [
  { id: "1", title: "Shaders", subtitle: "Canvas2D + CSS", accent: "#38bdf8" },
  { id: "2", title: "Motion", subtitle: "Reduced-motion safe", accent: "#a855f7" },
  { id: "3", title: "Registry", subtitle: "shadcn compatible", accent: "#34d399" },
  { id: "4", title: "MCP Tools", subtitle: "Live agent schema", accent: "#f59e0b" },
  { id: "5", title: "Dark Mode", subtitle: "Adaptive palette", accent: "#f43f5e" },
  { id: "6", title: "TypeScript", subtitle: "Strict exports", accent: "#6366f1" },
]

export default function DraggableGridDemo() {
  return <DraggableGrid items={tiles} />
}
