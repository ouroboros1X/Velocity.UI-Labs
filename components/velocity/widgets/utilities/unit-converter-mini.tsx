"use client"

import * as React from "react"
import { ArrowLeftRight, Ruler } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const CONVERSIONS = [
  { id: "px-rem", label: "px → rem", from: "px", to: "rem", factor: 1 / 16, def: 24 },
  { id: "km-mi", label: "km → mi", from: "km", to: "mi", factor: 0.621371, def: 10 },
  { id: "kg-lb", label: "kg → lb", from: "kg", to: "lb", factor: 2.20462, def: 5 },
] as const

export interface UnitConverterMiniProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function UnitConverterMini({
  surface = "obsidian",
  className,
}: UnitConverterMiniProps) {
  const [modeIdx, setModeIdx] = React.useState(0)
  const [reversed, setReversed] = React.useState(false)
  const [raw, setRaw] = React.useState("24")

  const mode = CONVERSIONS[modeIdx]
  const num = Number.parseFloat(raw) || 0
  const output = reversed ? num / mode.factor : num * mode.factor
  const fromUnit = reversed ? mode.to : mode.from
  const toUnit = reversed ? mode.from : mode.to

  const selectMode = (idx: number) => {
    setModeIdx(idx)
    setReversed(false)
    setRaw(String(CONVERSIONS[idx].def))
  }

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Ruler className="size-3.5 text-violet-400" />
          <span>Unit Converter</span>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-black/[0.05] dark:bg-white/[0.06] p-0.5 text-[10px]">
          {CONVERSIONS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => selectMode(idx)}
              className={cn(
                "px-2 py-0.5 rounded-full font-medium transition-colors",
                modeIdx === idx
                  ? "bg-white text-neutral-900 shadow-xs dark:bg-white/15 dark:text-white"
                  : "text-neutral-500 dark:text-neutral-400"
              )}
            >
              {c.from}/{c.to}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2.5 my-auto">
        <div className="flex-1 rounded-xl border border-black/[0.08] dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] px-3 py-2">
          <div className="text-[10px] uppercase tracking-wider text-neutral-400">
            {fromUnit}
          </div>
          <input
            type="number"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            aria-label="Input value"
            className="w-full bg-transparent text-lg font-semibold tabular-nums text-neutral-900 dark:text-white focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => setReversed((r) => !r)}
          aria-label="Swap units"
          className="size-8 shrink-0 inline-flex items-center justify-center rounded-full border border-black/[0.08] dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.06] text-neutral-600 dark:text-neutral-200 hover:bg-black/[0.08] dark:hover:bg-white/15 transition-colors"
        >
          <ArrowLeftRight className="size-3.5" />
        </button>

        <div className="flex-1 rounded-xl border border-black/[0.08] dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] px-3 py-2">
          <div className="text-[10px] uppercase tracking-wider text-neutral-400">
            {toUnit}
          </div>
          <div className="text-lg font-semibold tabular-nums text-emerald-400 truncate">
            {Number(output.toFixed(3))}
          </div>
        </div>
      </div>

      <div className="text-[10px] text-neutral-400 tabular-nums">
        Base ratio: 1 {mode.from} = {Number(mode.factor.toFixed(4))} {mode.to}
      </div>
    </VelocityWidget>
  )
}
