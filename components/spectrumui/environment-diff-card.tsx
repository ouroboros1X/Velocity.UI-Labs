"use client"

import * as React from "react"
import { Eye, EyeOff } from "lucide-react"

export interface EnvironmentDiffCardProps extends React.HTMLAttributes<HTMLDivElement> {}

const VARS = [
  { key: "MCP_PORT", staging: "3214", prod: "3214", match: true },
  { key: "RATE_LIMIT", staging: "100/m", prod: "1000/m", match: false },
  { key: "LOG_LEVEL", staging: "debug", prod: "warn", match: false },
]

/** Staging vs Production environment variable diff table with secret value masking toggle. */
export function EnvironmentDiffCard({ className, ...props }: EnvironmentDiffCardProps) {
  const [reveal, setReveal] = React.useState(true)

  return (
    <div
      className={[
        "mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-2.5 text-xs dark:border-neutral-800">
        <span className="font-semibold">Environment Diff (Staging vs Prod)</span>
        <button
          type="button"
          onClick={() => setReveal((r) => !r)}
          className="inline-flex items-center gap-1 rounded border border-neutral-200 px-2 py-0.5 text-[11px] dark:border-neutral-800"
        >
          {reveal ? <EyeOff className="size-3" /> : <Eye className="size-3" />}
          {reveal ? "Mask" : "Reveal"}
        </button>
      </div>

      <div className="divide-y divide-neutral-200 font-mono text-[11px] dark:divide-neutral-800">
        {VARS.map((v) => (
          <div key={v.key} className="grid grid-cols-3 items-center gap-2 px-4 py-2.5">
            <span className="font-semibold text-neutral-900 dark:text-neutral-100">{v.key}</span>
            <span className="text-neutral-500">{reveal ? v.staging : "••••"}</span>
            <span className={v.match ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}>
              {reveal ? v.prod : "••••"}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
