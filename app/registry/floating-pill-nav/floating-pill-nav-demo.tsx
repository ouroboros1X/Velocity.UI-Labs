"use client"

import { FloatingPillNav } from "@/components/spectrumui/floating-pill-nav"

const navItems = [
  { id: "components", label: "Components", badge: "199+" },
  { id: "blocks", label: "Blocks" },
  { id: "mcp", label: "MCP" },
  { id: "docs", label: "Docs" },
]

export default function FloatingPillNavDemo() {
  return (
    <div className="flex justify-center py-6">
      <FloatingPillNav items={navItems} />
    </div>
  )
}
