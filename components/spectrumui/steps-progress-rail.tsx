"use client"

import * as React from "react"
import { Check } from "lucide-react"

export interface StepItem {
  title: string
  description: string
}

export interface StepsProgressRailProps {
  steps?: StepItem[]
  initialStep?: number
  className?: string
}

const DEFAULT_STEPS: StepItem[] = [
  { title: "Account", description: "Verify email & workspace" },
  { title: "Configure", description: "Select tokens & presets" },
  { title: "Deploy", description: "Publish to edge CDN" },
]

export function StepsProgressRail({
  steps = DEFAULT_STEPS,
  initialStep = 1,
  className = "",
}: StepsProgressRailProps) {
  const [current, setCurrent] = React.useState(initialStep)

  return (
    <div className={`w-full max-w-lg rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm ${className}`}>
      <ol className="flex items-start justify-between gap-2">
        {steps.map((step, idx) => {
          const done = idx < current
          const active = idx === current
          return (
            <li key={step.title} className="flex-1 flex flex-col items-start gap-2">
              <button
                type="button"
                onClick={() => setCurrent(idx)}
                className="flex items-center gap-2 w-full text-left group"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                    done
                      ? "bg-emerald-600 text-white"
                      : active
                        ? "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 ring-4 ring-emerald-500/20"
                        : "border border-zinc-300 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400"
                  }`}
                >
                  {done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                </span>
                {idx < steps.length - 1 && (
                  <span className={`h-0.5 flex-1 rounded-full ${done ? "bg-emerald-500" : "bg-zinc-200 dark:bg-zinc-800"}`} />
                )}
              </button>
              <div>
                <div className={`text-xs font-semibold ${active || done ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-500"}`}>
                  {step.title}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{step.description}</div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
