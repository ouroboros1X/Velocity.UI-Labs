"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

const COMMANDS = {
  npm: "npx velocity-ui@latest add button",
  pnpm: "pnpm dlx velocity-ui@latest add button",
  bun: "bunx velocity-ui@latest add button",
} as const

export function CopyCodeSnippet() {
  const [pm, setPm] = React.useState<keyof typeof COMMANDS>("npm")
  const [copied, setCopied] = React.useState(false)

  return (
    <div className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-zinc-950 dark:text-zinc-50 space-y-2">
      <div className="flex gap-1">
        {(Object.keys(COMMANDS) as Array<keyof typeof COMMANDS>).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setPm(k)}
            className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${pm === k ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-500"}`}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 font-mono text-xs">
        <span className="truncate">{COMMANDS[pm]}</span>
        <button
          type="button"
          aria-label="Copy CLI command"
          onClick={() => {
            navigator.clipboard?.writeText(COMMANDS[pm])
            setCopied(true)
            setTimeout(() => setCopied(false), 1200)
          }}
          className="ml-2 shrink-0"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5 text-zinc-400" />}
        </button>
      </div>
    </div>
  )
}
