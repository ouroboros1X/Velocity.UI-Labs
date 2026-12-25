"use client"

import * as React from "react"
import { RotateCw } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

const DECK = [
  { q: "What enforces zero layout jitter on ticking counters?", a: "font-variant-numeric: tabular-nums (tabular-nums)" },
  { q: "Which CSS rule enables component-relative Bento scaling?", a: "@container queries on the widget shell" },
  { q: "Why guard Date clocks with useMounted() in Next.js?", a: "To avoid SSR vs client hydration mismatch warnings" },
]

export interface FlashcardFlipTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function FlashcardFlipTile({ surface = "obsidian", className }: FlashcardFlipTileProps) {
  const [idx, setIdx] = React.useState(0)
  const [flipped, setFlipped] = React.useState(false)
  const [reviewed, setReviewed] = React.useState(12)
  const card = DECK[idx]

  const grade = () => {
    setFlipped(false)
    setIdx((i) => (i + 1) % DECK.length)
    setReviewed((r) => Math.min(30, r + 1))
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold text-sky-400">System Flashcards</span>
        <span className="font-mono text-zinc-500">{reviewed} / 30</span>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="my-auto flex min-h-[78px] w-full items-center justify-between gap-3 rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-zinc-50/70 dark:bg-white/[0.03] px-4 py-3 text-left transition hover:border-sky-500/40"
      >
        <div>
          <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-400">
            {flipped ? "Answer" : "Question"}
          </div>
          <div className="mt-0.5 text-xs font-semibold leading-snug">{flipped ? card.a : card.q}</div>
        </div>
        <RotateCw className="h-4 w-4 shrink-0 text-zinc-400" />
      </button>

      <div className="grid grid-cols-3 gap-2">
        {(["Again", "Good", "Easy"] as const).map((btn) => (
          <button
            key={btn}
            type="button"
            onClick={grade}
            className="rounded-xl border border-black/[0.08] dark:border-white/[0.1] py-1 text-[10px] font-semibold hover:bg-emerald-500/15 hover:text-emerald-500 transition"
          >
            {btn}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
