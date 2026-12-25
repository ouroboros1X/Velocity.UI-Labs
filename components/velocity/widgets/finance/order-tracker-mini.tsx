"use client"

import * as React from "react"
import { PackageCheck } from "lucide-react"
import { VelocityWidget, VelocityWidgetBadge, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const STEPS = ["Ordered", "Packed", "In Transit", "Delivered"] as const

export interface OrderTrackerMiniProps {
  surface?: VelocityWidgetSurface
  orderId?: string
  className?: string
}

export function OrderTrackerMini({
  surface = "obsidian",
  orderId = "#VL-8492",
  className,
}: OrderTrackerMiniProps) {
  const [step, setStep] = React.useState(2)

  return (
    <VelocityWidget size="md" surface={surface} className={className}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PackageCheck className="h-4 w-4 text-emerald-500" />
          <div>
            <div className="text-xs font-bold">Order {orderId}</div>
            <div className="text-[10px] text-zinc-500">Velocity Hardware Key · Express</div>
          </div>
        </div>
        <VelocityWidgetBadge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-500 font-mono">
          {step === 3 ? "Arrived" : "ETA Tomorrow"}
        </VelocityWidgetBadge>
      </div>

      <div className="my-auto space-y-2.5 pt-2">
        <div className="relative flex items-center justify-between">
          <div className="absolute inset-x-3 top-2.5 h-0.5 bg-zinc-200 dark:bg-white/10" />
          <div
            className="absolute left-3 top-2.5 h-0.5 bg-emerald-500 transition-all duration-300"
            style={{ width: `${(step / (STEPS.length - 1)) * 90}%` }}
          />
          {STEPS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(idx)}
              className="relative z-10 flex flex-col items-center gap-1.5"
            >
              <span
                className={cn(
                  "h-5 w-5 rounded-full border-2 transition",
                  idx <= step
                    ? "border-emerald-500 bg-emerald-500"
                    : "border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#0B0B0D]",
                )}
              />
              <span className={cn("text-[10px] font-medium", idx <= step ? "text-zinc-900 dark:text-white" : "text-zinc-500")}>
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </VelocityWidget>
  )
}
