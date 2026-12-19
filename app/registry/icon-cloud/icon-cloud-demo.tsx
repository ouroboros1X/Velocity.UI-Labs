"use client"

import { useState } from "react"
import { IconCloud, type IconCloudItem } from "@/components/spectrumui/icon-cloud"

const ITEMS: readonly IconCloudItem[] = [
  { id: "react", label: "React" },
  { id: "ts", label: "TypeScript" },
  { id: "next", label: "Next.js" },
  { id: "tailwind", label: "Tailwind" },
  { id: "radix", label: "Radix" },
  { id: "mcp", label: "MCP" },
  { id: "canvas", label: "Canvas2D" },
  { id: "webgl", label: "WebGL" },
  { id: "a11y", label: "ARIA" },
  { id: "tokens", label: "Tokens" },
]

export default function IconCloudDemo() {
  const [selected, setSelected] = useState("React")
  return (
    <div className="mx-auto w-full max-w-md space-y-2 p-4">
      <IconCloud items={ITEMS} onSelect={(item) => setSelected(item.label)} />
      <p className="text-center text-xs text-neutral-500">Selected node: {selected}</p>
    </div>
  )
}
