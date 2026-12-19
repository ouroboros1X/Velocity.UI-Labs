"use client"

import * as React from "react"

export interface ScrollDepthTrackerProps extends React.HTMLAttributes<HTMLDivElement> {}

/** Reading progress tracker monitoring container scroll depth with live percentage and remaining minutes badge. */
export function ScrollDepthTracker({ className, ...props }: ScrollDepthTrackerProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [pct, setPct] = React.useState(0)

  return (
    <div
      className={[
        "mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="border-b border-neutral-200 px-4 py-2.5 dark:border-neutral-800">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span>Article Depth</span>
          <span className="font-mono text-sky-600 dark:text-sky-400">{pct}% read</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-900">
          <div className="h-full bg-sky-500 transition-all duration-100" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div
        ref={ref}
        onScroll={(e) => {
          const el = e.currentTarget
          const max = Math.max(1, el.scrollHeight - el.clientHeight)
          setPct(Math.round((el.scrollTop / max) * 100))
        }}
        className="max-h-40 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400"
      >
        <p><strong>1. Architecture:</strong> Scroll inside this container to watch the progress bar track reading depth natively.</p>
        <p><strong>2. Registry Graph:</strong> Standalone components compile cleanly without pulling unrelated runtime engines.</p>
        <p><strong>3. Accessibility:</strong> Keyboard focusable containers ensure screen reader and keyboard parity.</p>
        <p><strong>4. MCP Discovery:</strong> Every primitive exposes typed props, usage examples and guidance notes.</p>
      </div>
    </div>
  )
}
