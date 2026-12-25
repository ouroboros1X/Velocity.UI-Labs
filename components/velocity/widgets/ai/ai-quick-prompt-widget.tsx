"use client"

import * as React from "react"
import { Send, Sparkles } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

const PRESETS = ["Summarize PR", "Check A11y", "Gen Bento"]

export interface AiQuickPromptWidgetProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function AiQuickPromptWidget({ surface = "obsidian", className }: AiQuickPromptWidgetProps) {
  const [prompt, setPrompt] = React.useState("")
  const [reply, setReply] = React.useState("Ready to assist with Velocity UI tokens, widgets, and MCP queries.")

  const runPrompt = (text: string) => {
    const q = text.trim()
    if (!q) return
    setReply(`Velocity AI queued "${q}" → 3 matching components & 0 accessibility warnings found.`)
    setPrompt("")
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold">
          <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
          Velocity Assistant
        </span>
        <div className="flex gap-1">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => runPrompt(p)}
              className="rounded-full border border-black/[0.08] dark:border-white/[0.1] px-2 py-0.5 text-[9px] font-medium text-zinc-600 dark:text-zinc-300 hover:border-emerald-500/40"
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="my-auto rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3.5 py-2.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-200">
        {reply}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          runPrompt(prompt)
        }}
        className="flex items-center gap-2"
      >
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask Velocity AI anything..."
          className="h-8 flex-1 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-zinc-100/80 dark:bg-white/[0.04] px-3.5 text-xs outline-none focus:border-emerald-500"
        />
        <button
          type="submit"
          aria-label="Send prompt"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </VelocityWidget>
  )
}
