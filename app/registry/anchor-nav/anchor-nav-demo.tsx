"use client"

import { AnchorNav } from "@/components/spectrumui/anchor-nav"

const sections = [
  { id: "overview", label: "Overview", depth: 1 as const },
  { id: "installation", label: "Installation", depth: 1 as const },
  { id: "cli", label: "CLI Command", depth: 2 as const },
  { id: "props", label: "Component Props", depth: 1 as const },
  { id: "mcp", label: "MCP Discovery", depth: 1 as const },
]

export default function AnchorNavDemo() {
  return (
    <div className="flex justify-center">
      <AnchorNav sections={sections} />
    </div>
  )
}
