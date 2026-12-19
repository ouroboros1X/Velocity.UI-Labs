"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

export interface SpoilerRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  maxHeight?: number
  showLabel?: string
  hideLabel?: string
  defaultExpanded?: boolean
  children: React.ReactNode
}

/** Smooth height-clamped expandable container with gradient fade mask and accessible Show more / Show less trigger. */
export function SpoilerReveal({
  maxHeight = 96,
  showLabel = "Show more",
  hideLabel = "Show less",
  defaultExpanded = false,
  className,
  children,
  ...props
}: SpoilerRevealProps) {
  const [expanded, setExpanded] = React.useState(defaultExpanded)

  return (
    <div
      className={[
        "w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div
        className="relative overflow-hidden transition-[max-height] duration-300 ease-out"
        style={{ maxHeight: expanded ? 900 : maxHeight }}
      >
        <div className="text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">{children}</div>
        {!expanded ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent dark:from-neutral-950"
          />
        ) : null}
      </div>

      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((e) => !e)}
        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
      >
        <span>{expanded ? hideLabel : showLabel}</span>
        <ChevronDown className={`size-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
      </button>
    </div>
  )
}
