"use client"

import * as React from "react"
import { Dices, Coins } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

export interface DiceCoinRandomizerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function DiceCoinRandomizer({
  surface = "obsidian",
  className,
}: DiceCoinRandomizerProps) {
  const [mode, setMode] = React.useState<"d20" | "d6" | "coin">("d20")
  const [result, setResult] = React.useState<string>("18")
  const [rolls, setRolls] = React.useState(1)

  const roll = (nextMode = mode) => {
    setRolls((r) => r + 1)
    if (nextMode === "coin") {
      setResult(Math.random() < 0.5 ? "HEADS" : "TAILS")
    } else if (nextMode === "d6") {
      setResult(String(Math.floor(Math.random() * 6) + 1))
    } else {
      setResult(String(Math.floor(Math.random() * 20) + 1))
    }
  }

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {mode === "coin" ? (
            <Coins className="size-3.5 text-amber-400" />
          ) : (
            <Dices className="size-3.5 text-violet-400" />
          )}
          <span className="text-[11px] font-medium text-neutral-400">
            Randomizer
          </span>
        </div>
        <span className="text-[10px] tabular-nums text-neutral-400">
          #{rolls}
        </span>
      </div>

      <button
        type="button"
        onClick={() => roll()}
        className="my-auto flex flex-col items-center justify-center rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.04] py-4 hover:bg-black/[0.06] dark:hover:bg-white/[0.08] transition-colors"
      >
        <span className="text-3xl font-semibold tracking-tight tabular-nums text-neutral-900 dark:text-white">
          {result}
        </span>
        <span className="mt-1 text-[10px] text-neutral-400">
          Click to {mode === "coin" ? "flip" : "roll"}
        </span>
      </button>

      <div className="grid grid-cols-3 gap-1">
        {(["d6", "d20", "coin"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m)
              roll(m)
            }}
            className={cn(
              "rounded-lg py-1 text-[10px] font-semibold uppercase transition-colors",
              mode === m
                ? "bg-violet-500/20 text-violet-400"
                : "bg-black/[0.04] dark:bg-white/[0.05] text-neutral-400 hover:text-neutral-200"
            )}
          >
            {m}
          </button>
        ))}
      </div>
    </VelocityWidget>
  )
}
