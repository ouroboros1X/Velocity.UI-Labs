"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

export interface SpoilerCollapseBoxProps {
  title?: string
  content?: string
  className?: string
}

export function SpoilerCollapseBox({
  title = "Architecture Notes",
  content = "Velocity UI components ship as self-contained React and TypeScript modules with zero runtime lock-in. Every token adapts seamlessly across light and dark surfaces, respects prefers-reduced-motion, and exposes clean props for composition.",
  className = "",
}: SpoilerCollapseBoxProps) {
  const [expanded, setExpanded] = React.useState(false)

  return (
    <div className={`w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm ${className}`}>
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">{title}</h3>
      <p className={`text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 transition-all ${expanded ? "" : "line-clamp-2"}`}>
        {content}
      </p>
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
        className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
      >
        <span>{expanded ? "Show less" : "Show more"}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} />
      </button>
    </div>
  )
}
