"use client"

import * as React from "react"
import { Cpu } from "lucide-react"

export interface AiModelRouterProps extends React.HTMLAttributes<HTMLDivElement> {}

const STRATEGIES = [
  { id: "speed", label: "Lowest Latency", model: "Gemini 4 Flash", ttft: "140ms", cost: "$0.15 / 1M" },
  { id: "balanced", label: "Balanced Quality", model: "Claude 4.5 Sonnet", ttft: "310ms", cost: "$3.00 / 1M" },
  { id: "reasoning", label: "Deep Reasoning", model: "Gemini 4 Pro", ttft: "680ms", cost: "$5.00 / 1M" },
] as const

/** Interactive LLM routing selector tuning between latency, balanced cost and deep reasoning presets. */
export function AiModelRouter({ className, ...props }: AiModelRouterProps) {
  const [strategy, setStrategy] = React.useState<(typeof STRATEGIES)[number]["id"]>("balanced")
  const active = STRATEGIES.find((s) => s.id === strategy) ?? STRATEGIES[1]

  return (
    <div
      className={[
        "mx-auto w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center gap-2 text-xs font-semibold text-neutral-900 dark:text-neutral-100">
        <Cpu className="size-4 text-sky-500" />
        <span>AI Model Router</span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {STRATEGIES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStrategy(s.id)}
            className={`rounded-xl border px-2.5 py-2 text-[11px] font-medium transition ${
              strategy === s.id
                ? "border-sky-500 bg-sky-500/10 text-sky-600 dark:text-sky-300"
                : "border-neutral-200 text-neutral-600 hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-900"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-900">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-neutral-500">Selected Target</span>
          <p className="text-sm font-bold text-neutral-900 dark:text-neutral-100">{active.model}</p>
        </div>
        <div className="text-right font-mono text-[11px]">
          <p className="text-emerald-600 dark:text-emerald-400">TTFT {active.ttft}</p>
          <p className="text-neutral-500">{active.cost}</p>
        </div>
      </div>
    </div>
  )
}
