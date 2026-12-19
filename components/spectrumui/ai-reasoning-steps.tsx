"use client"

import * as React from "react"
import { ChevronDown, Sparkles } from "lucide-react"

export interface ReasoningStep {
  title: string
  duration: string
  detail: string
}

export interface AiReasoningStepsProps {
  steps?: ReasoningStep[]
  className?: string
}

const DEFAULT_STEPS: ReasoningStep[] = [
  { title: "Querying canonical registry", duration: "12ms", detail: "Matched 14 components in Navigation & Cards." },
  { title: "Resolving peer dependencies", duration: "8ms", detail: "Verified lucide-react and Tailwind CSS tokens." },
  { title: "Composing installation plan", duration: "15ms", detail: "Generated copy-paste TSX and CLI command." },
]

export function AiReasoningSteps({
  steps = DEFAULT_STEPS,
  className = "",
}: AiReasoningStepsProps) {
  const [open, setOpen] = React.useState(true)

  return (
    <div className={`w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 shadow-sm ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200"
      >
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
          Thought for 35ms ({steps.length} steps)
        </span>
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ol className="mt-3 space-y-2.5 border-l border-zinc-200 dark:border-zinc-800 pl-3.5">
          {steps.map((s) => (
            <li key={s.title} className="text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-zinc-900 dark:text-zinc-100">{s.title}</span>
                <span className="font-mono text-[11px] text-zinc-500">{s.duration}</span>
              </div>
              <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">{s.detail}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
