"use client"

import { ParallaxPills } from "@/components/spectrumui/parallax-pills"

const pills = [
  { label: "React 19", depth: 1.4, color: "#38bdf8" },
  { label: "TypeScript", depth: 0.9, color: "#6366f1" },
  { label: "Tailwind v4", depth: 1.8, color: "#22d3ee" },
  { label: "shadcn CLI", depth: 1.1, color: "#34d399" },
  { label: "MCP Protocol", depth: 2.0, color: "#a855f7" },
  { label: "Dark Mode", depth: 1.3, color: "#f59e0b" },
]

export default function ParallaxPillsDemo() {
  return <ParallaxPills pills={pills} />
}
