"use client"

import * as React from "react"
import { CardStack, type CardStackMode } from "@/components/spectrumui/card-stack"

const cards = [
  {
    id: "1",
    badge: "Registry",
    title: "Composable Primitives",
    subtitle: "shadcn-compatible JSON payloads",
    content: "Install any Velocity UI primitive directly via CLI or copy self-contained TSX without vendor lock-in.",
  },
  {
    id: "2",
    badge: "MCP",
    title: "Agent-Ready Discovery",
    subtitle: "Structured docs & props",
    content: "Every component exposes usage examples, props, guidance and validated dependency metadata over MCP.",
  },
  {
    id: "3",
    badge: "Motion",
    title: "Reduced-Motion Safe",
    subtitle: "CSS transforms + Canvas2D",
    content: "Respects prefers-reduced-motion automatically and pauses offscreen animations via IntersectionObserver.",
  },
]

export default function CardStackDemo() {
  const [mode, setMode] = React.useState<CardStackMode>("cycle")

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-center gap-2">
        {(["cycle", "fan"] as CardStackMode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              mode === m
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
          >
            {m} mode
          </button>
        ))}
      </div>
      <CardStack items={cards} mode={mode} />
      {mode === "cycle" && <p className="text-center text-xs text-muted-foreground">Swipe or click the front card to cycle the deck.</p>}
    </div>
  )
}
