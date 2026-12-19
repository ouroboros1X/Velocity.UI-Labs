"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

export interface SnippetCopyPillProps {
  command?: string
  symbol?: string
  className?: string
}

export function SnippetCopyPill({
  command = "npx velocity-ui add button",
  symbol = "$",
  className = "",
}: SnippetCopyPillProps) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = () => {
    navigator.clipboard?.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className={`inline-flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 px-3.5 py-2 font-mono text-xs shadow-sm ${className}`}>
      <span className="text-emerald-400 select-none">{symbol}</span>
      <code className="truncate max-w-[260px]">{command}</code>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy command"
        className="ml-1 rounded-md p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
      </button>
    </div>
  )
}
