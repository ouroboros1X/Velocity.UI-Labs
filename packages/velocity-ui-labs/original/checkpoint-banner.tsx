"use client"

import * as React from "react"
import { Bookmark, GitBranch, RotateCcw } from "lucide-react"

export interface CheckpointBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
  timestamp?: string
  summary?: string
  filesChanged?: number
  onRestore?: () => void
  onFork?: () => void
  restoreLabel?: string
  forkLabel?: string
}

/** Inline conversation checkpoint marker allowing users to restore or branch from a saved thread state. */
export function CheckpointBanner({
  label,
  timestamp,
  summary,
  filesChanged,
  onRestore,
  onFork,
  restoreLabel = "Restore",
  forkLabel = "Branch",
  className,
  ...props
}: CheckpointBannerProps) {
  return (
    <div
      role="region"
      aria-label={`Checkpoint: ${label}`}
      className={[
        "flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-neutral-300 bg-neutral-50/90 px-3.5 py-2.5 text-xs text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900/70 dark:text-neutral-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-neutral-200/80 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
          <Bookmark className="size-3.5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium">{label}</span>
            {timestamp ? <span className="font-mono text-[10.5px] text-neutral-500">{timestamp}</span> : null}
            {filesChanged !== undefined ? (
              <span className="rounded bg-neutral-200/80 px-1.5 py-0.5 font-mono text-[10px] text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                {filesChanged} {filesChanged === 1 ? "file" : "files"}
              </span>
            ) : null}
          </div>
          {summary ? <p className="mt-0.5 text-[11px] text-neutral-600 dark:text-neutral-400">{summary}</p> : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {onFork ? (
          <button
            type="button"
            onClick={onFork}
            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:bg-neutral-800"
          >
            <GitBranch className="size-3" />
            <span>{forkLabel}</span>
          </button>
        ) : null}
        {onRestore ? (
          <button
            type="button"
            onClick={onRestore}
            className="inline-flex items-center gap-1 rounded-lg bg-neutral-900 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            <RotateCcw className="size-3" />
            <span>{restoreLabel}</span>
          </button>
        ) : null}
      </div>
    </div>
  )
}
