"use client"

import * as React from "react"
import { Shuffle, Check } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"

const PALETTES = [
  [
    { hex: "#0B0B0D", oklch: "0.14 0.01 280" },
    { hex: "#10B981", oklch: "0.70 0.15 162" },
    { hex: "#38BDF8", oklch: "0.75 0.13 226" },
    { hex: "#A855F7", oklch: "0.62 0.22 302" },
    { hex: "#F4F4F5", oklch: "0.96 0.00 286" },
  ],
  [
    { hex: "#18181B", oklch: "0.21 0.01 285" },
    { hex: "#F43F5E", oklch: "0.64 0.21 15" },
    { hex: "#F59E0B", oklch: "0.77 0.16 70" },
    { hex: "#22C55E", oklch: "0.72 0.17 148" },
    { hex: "#E4E4E7", oklch: "0.91 0.00 286" },
  ],
]

export interface ColorPaletteWidgetProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ColorPaletteWidget({ surface = "obsidian", className }: ColorPaletteWidgetProps) {
  const [idx, setIdx] = React.useState(0)
  const [copiedHex, setCopiedHex] = React.useState<string | null>(null)
  const swatches = PALETTES[idx]

  const copy = (hex: string, oklch: string) => {
    navigator.clipboard?.writeText(`${hex} /* oklch(${oklch}) */`).catch(() => {})
    setCopiedHex(hex)
    window.setTimeout(() => setCopiedHex(null), 1300)
  }

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold">Palette Tokens</span>
          <div className="font-mono text-[10px] text-zinc-500">
            {copiedHex ? `Copied ${copiedHex}` : "Click swatch to copy HEX + OKLCH"}
          </div>
        </div>
        <VelocityWidgetAction
          aria-label="Shuffle palette"
          onClick={() => setIdx((i) => (i + 1) % PALETTES.length)}
          className="h-7 gap-1 px-2.5 text-[10px] font-medium"
        >
          <Shuffle className="h-3 w-3" />
          Shuffle
        </VelocityWidgetAction>
      </div>

      <div className="my-auto grid grid-cols-5 gap-2 pt-2">
        {swatches.map((s) => (
          <button
            key={s.hex}
            type="button"
            onClick={() => copy(s.hex, s.oklch)}
            className="flex flex-col items-center gap-1.5 text-center group"
          >
            <span
              className="flex h-16 w-full items-center justify-center rounded-2xl border border-black/10 dark:border-white/15 transition group-hover:scale-[1.03]"
              style={{ background: s.hex }}
            >
              {copiedHex === s.hex && <Check className="h-4 w-4 text-emerald-400 mix-blend-difference" />}
            </span>
            <span className="font-mono text-[9px] font-semibold text-zinc-500">{s.hex}</span>
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
