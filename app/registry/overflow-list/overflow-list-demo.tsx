"use client"

import { OverflowList } from "@/components/spectrumui/overflow-list"

export default function OverflowListDemo() {
  return (
    <div className="flex justify-center">
      <OverflowList
        maxVisible={4}
        items={["React", "TypeScript", "Tailwind", "shadcn", "MCP", "Radix", "Canvas2D", "SVG"]}
      />
    </div>
  )
}
