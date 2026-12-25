"use client"

import * as React from "react"
import { Copy, Check, Pin } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface QuickNotePadProps {
  size?: "sm" | "md"
  surface?: VelocityWidgetSurface
  defaultNote?: string
  className?: string
}

export function QuickNotePad({
  size = "sm",
  surface = "obsidian",
  defaultNote = "Velocity Widgets launch checklist:\n• Verify tabular-nums\n• Test light & dark borders",
  className,
}: QuickNotePadProps) {
  const [note, setNote] = React.useState(defaultNote)
  const [pinned, setPinned] = React.useState(true)
  const [copied, setCopied] = React.useState(false)

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(note).catch(() => {})
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <VelocityWidget size={size} surface={surface} className={cn("gap-2", className)}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold tracking-tight text-amber-500">Quick Note</span>
        <div className="flex items-center gap-1">
          <VelocityWidgetAction
            aria-label={pinned ? "Unpin note" : "Pin note"}
            onClick={() => setPinned((p) => !p)}
            className={cn("h-6 w-6", pinned && "text-amber-500 border-amber-500/40 bg-amber-500/10")}
          >
            <Pin className="h-3 w-3" />
          </VelocityWidgetAction>
          <VelocityWidgetAction aria-label="Copy note" onClick={handleCopy} className="h-6 w-6">
            {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
          </VelocityWidgetAction>
        </div>
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        aria-label="Quick note content"
        className="w-full flex-1 resize-none bg-transparent text-xs leading-relaxed text-zinc-800 dark:text-zinc-200 outline-none placeholder:text-zinc-400"
        placeholder="Jot a quick thought..."
      />

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>{pinned ? "Pinned" : "Draft"}</span>
        <span>{note.length} chars</span>
      </div>
    </VelocityWidget>
  )
}
