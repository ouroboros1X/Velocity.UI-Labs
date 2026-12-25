"use client"

import * as React from "react"
import { GraduationCap } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"

export interface ExamCountdownCardProps {
  surface?: VelocityWidgetSurface
  subject?: string
  daysLeft?: number
  targetDate?: string
  className?: string
}

export function ExamCountdownCard({
  surface = "obsidian",
  subject = "Systems Design",
  daysLeft = 11,
  targetDate = "Jan 05, 2027",
  className,
}: ExamCountdownCardProps) {
  const [readiness, setReadiness] = React.useState(76)
  const r = 20
  const c = 2 * Math.PI * r

  return (
    <VelocityWidget size="sm" surface={surface} className={className}>
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
          <GraduationCap className="h-3.5 w-3.5" />
          Exam
        </span>
        <span className="font-mono text-zinc-500">{readiness}% ready</span>
      </div>

      <button
        type="button"
        onClick={() => setReadiness((v) => (v >= 96 ? 68 : v + 8))}
        className="my-auto flex items-center justify-between gap-2 text-left"
      >
        <div>
          <div className="text-xs font-bold">{subject}</div>
          <div className="mt-1 font-mono text-2xl font-bold">{daysLeft} Days</div>
        </div>
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
          <svg viewBox="0 0 48 48" className="h-12 w-12 -rotate-90">
            <circle cx="24" cy="24" r={r} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="4.5" />
            <circle
              cx="24"
              cy="24"
              r={r}
              fill="none"
              stroke="#10b981"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={c * (1 - readiness / 100)}
            />
          </svg>
          <span className="absolute font-mono text-[9px] font-bold">{readiness}%</span>
        </div>
      </button>

      <div className="border-t border-black/[0.06] dark:border-white/[0.06] pt-2 font-mono text-[10px] text-zinc-500">
        Target: {targetDate}
      </div>
    </VelocityWidget>
  )
}
