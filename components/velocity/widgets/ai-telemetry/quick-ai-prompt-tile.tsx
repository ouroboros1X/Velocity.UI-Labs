"use client"

import * as React from "react"
import { Send, Sparkles } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

const CHIPS = ["Summarize", "Generate SQL", "Refactor"] as const

export interface QuickAiPromptTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function QuickAiPromptTile({ surface = "obsidian", className }: QuickAiPromptTileProps) {
  const [input, setInput] = React.useState("")
  const [reply, setReply] = React.useState("Select a quick action chip or type a prompt below.")

  const run = (q: string) => {
    const text = q.trim()
    if (!text) return
    if (text === "Summarize") setReply("Summary: 70 clean-room Bento widgets passing TypeScript & Playwright.")
    else if (text === "Generate SQL") setReply("SELECT slug, category FROM velocity_widgets WHERE size = 'md';")
    else if (text === "Refactor") setReply("Extracted shared tabular-nums shell with zero layout shift.")
    else setReply(`Velocity AI completed "${text}" using 412 tokens in 0.3s.`)
    setInput("")
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
          <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
          Quick AI
        </span>
        <div className="flex gap-1">
          {CHIPS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => run(c)}
              className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2.5 py-0.5 text-[10px] font-medium hover:border-emerald-500/40"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="my-auto truncate rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-zinc-700 dark:text-zinc-200">
        {reply}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          run(input)
        }}
        className="flex items-center gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Velocity AI..."
          className="h-8 flex-1 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-zinc-100/80 dark:bg-white/[0.04] px-3.5 text-xs outline-none focus:border-emerald-500"
        />
        <button
          type="submit"
          aria-label="Run prompt"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </VelocityWidget>
  )
}
