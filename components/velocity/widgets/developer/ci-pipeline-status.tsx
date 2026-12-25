"use client"

import * as React from "react"
import { Check, RotateCw } from "lucide-react"
import { VelocityWidget, VelocityWidgetAction, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const STAGES = [
  { name: "Lint", time: "4s" },
  { name: "Typecheck", time: "14s" },
  { name: "Build", time: "28s" },
  { name: "Deploy", time: "9s" },
]

export interface CiPipelineStatusProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function CiPipelineStatus({ surface = "obsidian", className }: CiPipelineStatusProps) {
  const [step, setStep] = React.useState(4)
  const [running, setRunning] = React.useState(false)

  const rerun = () => {
    setRunning(true)
    setStep(0)
  }

  React.useEffect(() => {
    if (!running) return
    if (step >= STAGES.length) {
      setRunning(false)
      return
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), 450)
    return () => window.clearTimeout(id)
  }, [running, step])

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold">CI/CD Pipeline #1842</span>
          <div className="text-[10px] text-zinc-500">
            {running ? `Running stage ${step + 1} of 4…` : "All 4 checks passed in 55s"}
          </div>
        </div>
        <VelocityWidgetAction aria-label="Re-run pipeline" onClick={rerun} className="h-7 gap-1 px-2.5 text-[10px] font-medium">
          <RotateCw className={cn("h-3 w-3", running && "animate-spin text-emerald-500")} />
          Re-run
        </VelocityWidgetAction>
      </div>

      <div className="my-auto grid grid-cols-4 gap-2 pt-2">
        {STAGES.map((s, idx) => {
          const done = idx < step
          const active = running && idx === step
          return (
            <div
              key={s.name}
              className={cn(
                "flex flex-col justify-between rounded-2xl border p-2.5 transition",
                done
                  ? "border-emerald-500/35 bg-emerald-500/10"
                  : active
                    ? "border-amber-500/40 bg-amber-500/10"
                    : "border-black/[0.06] dark:border-white/[0.07] opacity-60",
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold">{s.name}</span>
                {done && <Check className="h-3.5 w-3.5 text-emerald-500" />}
              </div>
              <div className="mt-3 font-mono text-[10px] text-zinc-500">
                {done ? s.time : active ? "Running" : "Queued"}
              </div>
            </div>
          )
        })}
      </div>
    </VelocityWidget>
  )
}
