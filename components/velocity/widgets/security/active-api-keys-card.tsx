"use client"

import * as React from "react"
import { Eye, EyeOff, RotateCw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

const INITIAL_KEYS = [
  { id: "k1", label: "Production Deploy", prefix: "vel_live_84k9m9f2a", lastUsed: "2m ago" },
  { id: "k2", label: "CI Read Token", prefix: "vel_ci_19p2q3c8d", lastUsed: "1h ago" },
]

export interface ActiveApiKeysCardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ActiveApiKeysCard({ surface = "obsidian", className }: ActiveApiKeysCardProps) {
  const [keys, setKeys] = React.useState(INITIAL_KEYS)
  const [revealed, setRevealed] = React.useState<string | null>(null)

  const rotate = (id: string) => {
    setKeys((prev) =>
      prev.map((k) => (k.id === id ? { ...k, prefix: k.prefix.slice(0, 9) + Math.random().toString(36).slice(2, 10), lastUsed: "Just rotated" } : k)),
    )
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">API Tokens</span>
        <span className="font-mono text-[10px] text-zinc-500">Scoped · TLS 1.3</span>
      </div>

      <div className="my-auto space-y-2 pt-1">
        {keys.map((k) => {
          const shown = revealed === k.id
          const masked = `${k.prefix.slice(0, 9)}••••${k.prefix.slice(-4)}`
          return (
            <div
              key={k.id}
              className="flex items-center justify-between gap-2 rounded-2xl border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-white/[0.03] px-3 py-2 text-xs"
            >
              <div className="min-w-0">
                <div className="font-semibold">{k.label}</div>
                <div className="truncate font-mono text-[10px] text-zinc-500">
                  {shown ? k.prefix : masked} · {k.lastUsed}
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <VelocityWidgetAction
                  aria-label={shown ? "Hide key" : "Reveal key"}
                  onClick={() => setRevealed(shown ? null : k.id)}
                  className="h-7 w-7"
                >
                  {shown ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                </VelocityWidgetAction>
                <VelocityWidgetAction
                  aria-label={`Rotate ${k.label}`}
                  onClick={() => rotate(k.id)}
                  className="h-7 gap-1 px-2 text-[10px] font-medium"
                >
                  <RotateCw className="h-3 w-3" /> Rotate
                </VelocityWidgetAction>
              </div>
            </div>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
