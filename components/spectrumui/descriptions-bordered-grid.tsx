"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

export interface DescriptionEntry {
  label: string
  value: string
  copyable?: boolean
  span?: number
}

export interface DescriptionsBorderedGridProps {
  title?: string
  items?: DescriptionEntry[]
  className?: string
}

const DEFAULT_ITEMS: DescriptionEntry[] = [
  { label: "Service", value: "velocity-edge-api" },
  { label: "Region", value: "us-east-1 (N. Virginia)" },
  { label: "Status", value: "Healthy · 99.99% SLA" },
  { label: "Runtime", value: "Node 22 · ESM" },
  { label: "Endpoint", value: "https://api.velocityui.dev/v1/mcp", copyable: true, span: 2 },
]

export function DescriptionsBorderedGrid({
  title = "Deployment Metadata",
  items = DEFAULT_ITEMS,
  className = "",
}: DescriptionsBorderedGridProps) {
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null)

  const copy = (label: string, val: string) => {
    navigator.clipboard?.writeText(val)
    setCopiedKey(label)
    setTimeout(() => setCopiedKey(null), 1400)
  }

  return (
    <div className={`w-full max-w-lg rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden shadow-sm ${className}`}>
      <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">{title}</h3>
      </div>
      <dl className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 divide-zinc-200 dark:divide-zinc-800">
        {items.map((item) => (
          <div
            key={item.label}
            className={`flex items-center justify-between gap-2 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 ${
              item.span === 2 ? "sm:col-span-2" : "sm:odd:border-r sm:odd:border-zinc-200 dark:sm:odd:border-zinc-800"
            }`}
          >
            <div className="min-w-0">
              <dt className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">{item.label}</dt>
              <dd className="text-xs font-medium text-zinc-900 dark:text-zinc-100 truncate mt-0.5">{item.value}</dd>
            </div>
            {item.copyable && (
              <button
                type="button"
                onClick={() => copy(item.label, item.value)}
                aria-label={`Copy ${item.label}`}
                className="shrink-0 p-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                {copiedKey === item.label ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>
        ))}
      </dl>
    </div>
  )
}
