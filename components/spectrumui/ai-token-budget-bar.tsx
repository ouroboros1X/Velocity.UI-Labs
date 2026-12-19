"use client"

import * as React from "react"

export interface AiTokenBudgetBarProps {
  promptTokens?: number
  completionTokens?: number
  limit?: number
  className?: string
}

export function AiTokenBudgetBar({
  promptTokens = 1840,
  completionTokens = 920,
  limit = 4096,
  className = "",
}: AiTokenBudgetBarProps) {
  const total = promptTokens + completionTokens
  const pPct = Math.round((promptTokens / limit) * 100)
  const cPct = Math.round((completionTokens / limit) * 100)

  return (
    <div className={`w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm ${className}`}>
      <div className="flex items-center justify-between text-xs mb-2">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">Context Window</span>
        <span className="font-mono text-zinc-500">
          {total.toLocaleString()} / {limit.toLocaleString()} tok
        </span>
      </div>
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900">
        <div className="bg-blue-500" style={{ width: `${pPct}%` }} title={`Prompt: ${promptTokens}`} />
        <div className="bg-emerald-500" style={{ width: `${cPct}%` }} title={`Completion: ${completionTokens}`} />
      </div>
      <div className="mt-2.5 flex items-center justify-between text-[11px] text-zinc-500">
        <span>Prompt: {promptTokens}</span>
        <span>Completion: {completionTokens}</span>
        <span className="font-mono">~${(total * 0.000003).toFixed(4)}</span>
      </div>
    </div>
  )
}
