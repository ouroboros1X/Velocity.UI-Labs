"use client"

import * as React from "react"
import { Keyboard } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const PRESETS = {
  Design: [
    { keys: ["⌘", "K"], action: "Command Palette" },
    { keys: ["⇧", "A"], action: "Auto Layout" },
    { keys: ["⌥", "G"], action: "Toggle Grid" },
    { keys: ["⌘", "D"], action: "Duplicate Node" },
  ],
  Code: [
    { keys: ["⌘", "P"], action: "Quick Open" },
    { keys: ["⌘", "⇧", "F"], action: "Workspace Find" },
    { keys: ["⌥", "↑"], action: "Move Line Up" },
    { keys: ["⌘", "/"], action: "Toggle Comment" },
  ],
} as const

export interface KeyboardShortcutDeckProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function KeyboardShortcutDeck({
  surface = "obsidian",
  className,
}: KeyboardShortcutDeckProps) {
  const [tab, setTab] = React.useState<"Design" | "Code">("Design")
  const [activeIdx, setActiveIdx] = React.useState<number | null>(0)
  const items = PRESETS[tab]

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Keyboard className="size-3.5 text-emerald-400" />
          <span>Shortcut Deck</span>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-black/[0.05] dark:bg-white/[0.06] p-0.5 text-[11px]">
          {(["Design", "Code"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTab(t)
                setActiveIdx(0)
              }}
              className={cn(
                "px-2.5 py-0.5 rounded-full font-medium transition-colors",
                tab === t
                  ? "bg-white text-neutral-900 shadow-xs dark:bg-white/15 dark:text-white"
                  : "text-neutral-500 dark:text-neutral-400"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-2">
        {items.map((item, idx) => (
          <button
            key={item.action}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={cn(
              "flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left transition-colors",
              activeIdx === idx
                ? "border-emerald-500/40 bg-emerald-500/10"
                : "border-black/[0.06] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.03]"
            )}
          >
            <span className="text-[11px] font-medium text-neutral-800 dark:text-neutral-200 truncate">
              {item.action}
            </span>
            <span className="flex items-center gap-0.5 shrink-0">
              {item.keys.map((k) => (
                <kbd
                  key={k}
                  className="rounded border border-black/[0.12] dark:border-white/15 bg-white/80 dark:bg-white/10 px-1.5 py-0.5 text-[9px] font-semibold text-neutral-800 dark:text-white"
                >
                  {k}
                </kbd>
              ))}
            </span>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
