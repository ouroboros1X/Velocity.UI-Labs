"use client"

import * as React from "react"
import { Check, Copy, GitBranch } from "lucide-react"

export interface GitBranchBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  branches?: { name: string; sha: string; ahead: number }[]
}

const DEFAULT_BRANCHES = [
  { name: "main", sha: "b49d92d", ahead: 0 },
  { name: "feat/batch-17", sha: "f81c30a", ahead: 4 },
]

/** Interactive Git branch switcher pill displaying short commit SHA, ahead count and copy action. */
export function GitBranchBadge({ branches = DEFAULT_BRANCHES, className, ...props }: GitBranchBadgeProps) {
  const [idx, setIdx] = React.useState(0)
  const [copied, setCopied] = React.useState(false)
  const current = branches[idx] ?? branches[0]

  const copySha = async () => {
    try {
      await navigator.clipboard.writeText(current.sha)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1200)
    } catch {
      setCopied(true)
    }
  }

  return (
    <div
      className={[
        "inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % branches.length)}
        className="inline-flex items-center gap-1.5 font-mono font-semibold text-neutral-900 hover:text-sky-500 dark:text-neutral-100"
      >
        <GitBranch className="size-3.5 text-sky-500" />
        <span>{current.name}</span>
      </button>
      <span className="text-neutral-300 dark:text-neutral-700">|</span>
      <button
        type="button"
        onClick={copySha}
        className="inline-flex items-center gap-1 font-mono text-[11px] text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200"
      >
        <span>{current.sha}</span>
        {copied ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
      </button>
      {current.ahead > 0 ? (
        <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
          +{current.ahead}
        </span>
      ) : null}
    </div>
  )
}
