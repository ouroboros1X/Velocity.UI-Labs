"use client"

import { AnimatedList } from "@/components/spectrumui/animated-list"

const events = [
  { id: "1", title: "Registry item published", description: "globe-3d.json synced to public/r/", time: "just now", badge: "R", color: "#0ea5e9" },
  { id: "2", title: "MCP server indexed", description: "All 500+ exports discoverable via tool calls", time: "2m ago", badge: "M", color: "#8b5cf6" },
  { id: "3", title: "TypeScript passed", description: "tsc --noEmit completed with zero diagnostics", time: "5m ago", badge: "T", color: "#10b981" },
  { id: "4", title: "Standalone bundle verified", description: "No internal @/ imports detected", time: "9m ago", badge: "P", color: "#f59e0b" },
]

export default function AnimatedListDemo() {
  return <AnimatedList items={events} selectionMode listLabel="Recent activity" className="mx-auto" />
}
