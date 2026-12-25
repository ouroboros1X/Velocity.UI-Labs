"use client"

import * as React from "react"
import { Timer, Play, Pause, RotateCcw } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetAction,
  useCountdown,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

const STAGES = [
  { name: "Bloom", seconds: 45, ratio: "1:16" },
  { name: "Pour", seconds: 150, ratio: "1:16" },
  { name: "Espresso", seconds: 28, ratio: "1:2" },
]

export interface PourOverBrewTimerProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function PourOverBrewTimer({
  surface = "obsidian",
  className,
}: PourOverBrewTimerProps) {
  const [stageIdx, setStageIdx] = React.useState(0)
  const stage = STAGES[stageIdx]
  const { formatted, running, toggle, reset, progress } = useCountdown(
    stage.seconds
  )

  const selectStage = (idx: number) => {
    setStageIdx(idx)
    reset(STAGES[idx].seconds)
  }

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Timer className="size-3.5 text-amber-400" />
          <span className="text-[11px] font-medium text-neutral-400">
            Brew Timer
          </span>
        </div>
        <span className="text-[10px] font-mono text-amber-400">
          {stage.ratio}
        </span>
      </div>

      <div className="my-auto text-center">
        <div className="text-3xl font-semibold tracking-tight tabular-nums text-neutral-900 dark:text-white">
          {formatted}
        </div>
        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/10">
          <div
            className="h-full rounded-full bg-amber-400 transition-all"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1">
          {STAGES.map((s, idx) => (
            <button
              key={s.name}
              type="button"
              onClick={() => selectStage(idx)}
              className={cn(
                "rounded-md px-1.5 py-0.5 text-[10px] font-medium transition-colors",
                idx === stageIdx
                  ? "bg-amber-500/20 text-amber-400"
                  : "text-neutral-400 hover:text-neutral-200"
              )}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <VelocityWidgetAction
            aria-label="Reset brew timer"
            className="size-6"
            onClick={() => reset(stage.seconds)}
          >
            <RotateCcw className="size-3" />
          </VelocityWidgetAction>
          <VelocityWidgetAction
            aria-label={running ? "Pause brew timer" : "Start brew timer"}
            className="size-6"
            onClick={toggle}
          >
            {running ? <Pause className="size-3" /> : <Play className="size-3" />}
          </VelocityWidgetAction>
        </div>
      </div>
    </VelocityWidget>
  )
}
