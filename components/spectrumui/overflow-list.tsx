"use client"

import * as React from "react"

export interface OverflowListProps extends React.HTMLAttributes<HTMLDivElement> {
  items: string[]
  maxVisible?: number
}

/** Compact chip list that collapses extra items into an expandable +N overflow summary pill. */
export function OverflowList({ items, maxVisible = 4, className, ...props }: OverflowListProps) {
  const [showAll, setShowAll] = React.useState(false)
  const visible = showAll ? items : items.slice(0, maxVisible)
  const hiddenCount = Math.max(0, items.length - maxVisible)

  return (
    <div className={["flex flex-wrap items-center gap-1.5", className].filter(Boolean).join(" ")} {...props}>
      {visible.map((item) => (
        <span
          key={item}
          className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
        >
          {item}
        </span>
      ))}
      {hiddenCount > 0 ? (
        <button
          type="button"
          onClick={() => setShowAll((s) => !s)}
          className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-600 hover:bg-sky-500/20 dark:text-sky-300"
        >
          {showAll ? "Collapse" : `+${hiddenCount} more`}
        </button>
      ) : null}
    </div>
  )
}
