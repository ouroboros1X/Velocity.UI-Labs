"use client"

import { StickyScroll } from "@/components/spectrumui/sticky-scroll"

const chapters = [
  {
    id: "registry",
    title: "1. Unified Registry",
    description: "Install individual primitives with zero runtime overhead.",
    preview: <span className="font-mono text-xs text-sky-400">npx shadcn@latest add @spectrumui/bento-grid</span>,
  },
  {
    id: "themes",
    title: "2. Adaptive Light & Dark",
    description: "First-class dark mode tokens across every component and canvas.",
    preview: <span className="text-sm font-semibold text-emerald-400">Dark &amp; Light Verified</span>,
  },
  {
    id: "mcp",
    title: "3. MCP Integration",
    description: "Agents search, inspect props and retrieve exact source over MCP.",
    preview: <span className="font-mono text-xs text-purple-300">500+ MCP Entries Resolved</span>,
  },
]

export default function StickyScrollDemo() {
  return <StickyScroll chapters={chapters} />
}
