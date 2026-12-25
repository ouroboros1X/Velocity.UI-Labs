"use client"

import * as React from "react"
import { BookOpen, Plus, RotateCcw } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetAction,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

export interface WordCountGoalRingProps {
  surface?: VelocityWidgetSurface
  className?: string
  initialWords?: number
  goalWords?: number
}

export function WordCountGoalRing({
  surface = "obsidian",
  className,
  initialWords = 1420,
  goalWords = 2000,
}: WordCountGoalRingProps) {
  const [words, setWords] = React.useState(initialWords)
  const pct = Math.min(100, Math.round((words / goalWords) * 100))
  const readingMins = Math.max(1, Math.round(words / 200))

  const radius = 32
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (pct / 100) * circumference

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <BookOpen className="size-3.5 text-emerald-400 shrink-0" />
          <span className="text-[11px] font-medium text-neutral-400 truncate">
            Daily Words
          </span>
        </div>
        <div className="flex items-center gap-1">
          <VelocityWidgetAction
            aria-label="Reset word count"
            className="size-6"
            onClick={() => setWords(initialWords)}
          >
            <RotateCcw className="size-3" />
          </VelocityWidgetAction>
          <VelocityWidgetAction
            aria-label="Add 100 words"
            className="size-6"
            onClick={() => setWords((w) => w + 100)}
          >
            <Plus className="size-3" />
          </VelocityWidgetAction>
        </div>
      </div>

      <div className="flex items-center justify-center my-auto">
        <div className="relative size-[82px] flex items-center justify-center">
          <svg
            className="size-full -rotate-90"
            viewBox="0 0 80 80"
            aria-hidden="true"
          >
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              className="text-neutral-200 dark:text-white/10"
            />
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="#10b981"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-base font-semibold tracking-tight tabular-nums text-neutral-900 dark:text-white">
              {pct}%
            </span>
            <span className="text-[10px] tabular-nums text-neutral-400">
              {readingMins} min
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-baseline justify-between gap-1 text-[11px] tabular-nums">
        <span className="font-semibold text-neutral-900 dark:text-white">
          {words.toLocaleString()}
        </span>
        <span className="text-neutral-400">/ {goalWords.toLocaleString()} words</span>
      </div>
    </VelocityWidget>
  )
}
