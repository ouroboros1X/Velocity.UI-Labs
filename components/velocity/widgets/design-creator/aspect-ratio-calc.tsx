"use client"

import * as React from "react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const RATIOS = [
  { label: "16:9", w: 16, h: 9 },
  { label: "4:3", w: 4, h: 3 },
  { label: "1:1", w: 1, h: 1 },
  { label: "9:16", w: 9, h: 16 },
] as const

export interface AspectRatioCalcProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function AspectRatioCalc({ surface = "obsidian", className }: AspectRatioCalcProps) {
  const [ratioIdx, setRatioIdx] = React.useState(0)
  const [width, setWidth] = React.useState("1920")
  const r = RATIOS[ratioIdx]
  const wNum = Math.max(1, Number(width) || 1920)
  const computedH = Math.round((wNum / r.w) * r.h)

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-semibold">Aspect Calc</span>
        <span className="font-mono text-emerald-500 font-bold">{r.label}</span>
      </div>

      <div className="my-auto grid grid-cols-2 gap-2">
        <label className="rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-zinc-100/70 dark:bg-white/[0.04] p-2">
          <span className="block text-[9px] text-zinc-500">Width (px)</span>
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
            className="mt-0.5 w-full bg-transparent font-mono text-sm font-bold outline-none"
          />
        </label>
        <div className="rounded-xl border border-black/[0.06] dark:border-white/[0.08] bg-zinc-50/70 dark:bg-white/[0.02] p-2">
          <span className="block text-[9px] text-zinc-500">Height (px)</span>
          <div className="mt-0.5 font-mono text-sm font-bold text-emerald-500">{computedH}</div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1">
        {RATIOS.map((item, i) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setRatioIdx(i)}
            className={cn(
              "rounded-lg py-1 font-mono text-[9px] font-semibold transition",
              ratioIdx === i ? "bg-emerald-500 text-zinc-950" : "text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-white/5",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
