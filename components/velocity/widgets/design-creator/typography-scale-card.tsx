"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const SCALES = [
  { id: "Sm", size: "13px", lh: "1.45", cls: "text-[13px] leading-[1.45]" },
  { id: "Md", size: "16px", lh: "1.4", cls: "text-base leading-[1.4]" },
  { id: "Lg", size: "22px", lh: "1.25", cls: "text-[22px] leading-[1.25]" },
  { id: "Display", size: "30px", lh: "1.1", cls: "text-3xl leading-[1.1]" },
] as const

export interface TypographyScaleCardProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function TypographyScaleCard({ surface = "obsidian", className }: TypographyScaleCardProps) {
  const [idx, setIdx] = React.useState(2)
  const s = SCALES[idx]

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold">Type Scale</span>
        <div className="flex gap-1 rounded-full border border-black/[0.08] dark:border-white/[0.08] p-0.5 text-[10px]">
          {SCALES.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIdx(i)}
              className={cn(
                "rounded-full px-2 py-0.5 font-medium transition",
                idx === i ? "bg-emerald-500 text-zinc-950 font-semibold" : "text-zinc-500",
              )}
            >
              {item.id}
            </button>
          ))}
        </div>
      </div>

      <div className="my-auto flex h-20 items-center overflow-hidden">
        <p className={cn("truncate font-bold tracking-tight transition-all", s.cls)}>
          Velocity Design System
        </p>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span>Geist Sans · 700</span>
        <span>{s.size} / {s.lh} lh</span>
      </div>
    </VelocityWidget>
  )
}
