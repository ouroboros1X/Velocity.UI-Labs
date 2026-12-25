"use client"

import * as React from "react"
import { RotateCcw, Sparkles } from "lucide-react"

const FULL_TEXT = "Velocity MCP resolved 1,400+ components and prepared your install plan in 14ms."

export function AiStreamingBubble() {
  const [idx, setIdx] = React.useState(FULL_TEXT.length)

  React.useEffect(() => {
    if (idx >= FULL_TEXT.length) return
    const t = setTimeout(() => setIdx((i) => i + 2), 24)
    return () => clearTimeout(t)
  }, [idx])

  return (
    <div className="w-full max-w-md space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-500">
          <Sparkles className="h-3.5 w-3.5" />
          Velocity Assistant
        </span>
        <button type="button" onClick={() => setIdx(0)} className="inline-flex items-center gap-1 text-[11px] text-zinc-500 hover:underline">
          <RotateCcw className="h-3 w-3" /> Stream
        </button>
      </div>
      <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">{FULL_TEXT.slice(0, idx)}</p>
    </div>
  )
}
