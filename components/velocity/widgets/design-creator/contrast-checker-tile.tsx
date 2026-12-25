"use client"

import * as React from "react"
import { ArrowLeftRight } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

const PAIRS = [
  { fg: "#10B981", bg: "#0B0B0D", ratio: "12.4:1", aa: true, aaa: true },
  { fg: "#09090B", bg: "#FFFFFF", ratio: "19.8:1", aa: true, aaa: true },
  { fg: "#F59E0B", bg: "#18181B", ratio: "8.9:1", aa: true, aaa: true },
]

export interface ContrastCheckerTileProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ContrastCheckerTile({ surface = "obsidian", className }: ContrastCheckerTileProps) {
  const [idx, setIdx] = React.useState(0)
  const [inverted, setInverted] = React.useState(false)
  const p = PAIRS[idx]
  const fg = inverted ? p.bg : p.fg
  const bg = inverted ? p.fg : p.bg

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <button type="button" onClick={() => setIdx((i) => (i + 1) % PAIRS.length)} className="font-semibold hover:text-emerald-500">
          Contrast
        </button>
        <VelocityWidgetAction aria-label="Swap foreground and background" onClick={() => setInverted((v) => !v)} className="h-6 w-6">
          <ArrowLeftRight className="h-3 w-3" />
        </VelocityWidgetAction>
      </div>

      <div
        className="my-auto flex h-20 flex-col items-center justify-center rounded-2xl border border-black/10 dark:border-white/10 transition-colors"
        style={{ background: bg, color: fg }}
      >
        <div className="text-2xl font-bold leading-none">Aa</div>
        <div className="mt-1 font-mono text-xs font-bold">{p.ratio}</div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-zinc-500">{fg}</span>
        <div className="flex gap-1">
          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-500">AA</span>
          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-500">AAA</span>
        </div>
      </div>
    </VelocityWidget>
  )
}
