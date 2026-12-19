"use client"

import { ArcList } from "@/components/spectrumui/arc-list"

const items = [
  { id: "1", title: "Primitives", subtitle: "Accessible headless foundations with clean styling.", gradient: "linear-gradient(135deg,#0ea5e9,#2563eb)" },
  { id: "2", title: "Animations", subtitle: "GPU-composited springs and Canvas2D shaders.", gradient: "linear-gradient(135deg,#8b5cf6,#d946ef)" },
  { id: "3", title: "Blocks", subtitle: "Full application sections ready to copy.", gradient: "linear-gradient(135deg,#10b981,#0d9488)" },
  { id: "4", title: "MCP Server", subtitle: "Search and retrieve every component over MCP.", gradient: "linear-gradient(135deg,#f59e0b,#ea580c)" },
]

export default function ArcListDemo() {
  return <ArcList items={items} />
}
