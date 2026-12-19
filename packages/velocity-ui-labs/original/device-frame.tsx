"use client"

import * as React from "react"
import { Lock, RotateCw } from "lucide-react"

export interface DeviceFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "browser" | "phone" | "tablet"
  url?: string
  title?: string
  onRefresh?: () => void
  children: React.ReactNode
}

/** Responsive browser window, smartphone and tablet mockup frames with chrome controls and light/dark themes. */
export function DeviceFrame({
  variant = "browser",
  url = "https://velocityui.dev",
  title = "Velocity UI",
  onRefresh,
  className,
  children,
  ...props
}: DeviceFrameProps) {
  if (variant === "phone") {
    return (
      <div
        className={[
          "mx-auto w-full max-w-[280px] rounded-[2.25rem] border-[6px] border-neutral-900 bg-neutral-950 p-2 shadow-xl dark:border-neutral-700",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        <div className="relative overflow-hidden rounded-[1.75rem] bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
          <div className="flex items-center justify-center pt-2.5 pb-1.5">
            <span className="h-4 w-20 rounded-full bg-neutral-900 dark:bg-neutral-800" aria-hidden="true" />
          </div>
          <div className="min-h-60">{children}</div>
        </div>
      </div>
    )
  }

  if (variant === "tablet") {
    return (
      <div
        className={[
          "mx-auto w-full max-w-lg rounded-[1.75rem] border-[8px] border-neutral-900 bg-neutral-950 p-1.5 shadow-xl dark:border-neutral-700",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        <div className="overflow-hidden rounded-[1.15rem] bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
          {children}
        </div>
      </div>
    )
  }

  return (
    <div
      className={[
        "w-full overflow-hidden rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between gap-3 border-b border-neutral-200 bg-neutral-50 px-3.5 py-2 dark:border-neutral-800 dark:bg-neutral-900/70">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-rose-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="flex min-w-0 max-w-xs flex-1 items-center justify-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-[11px] text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
          <Lock className="size-3 shrink-0 text-emerald-500" aria-hidden="true" />
          <span className="truncate">{url || title}</span>
        </div>
        <button
          type="button"
          aria-label="Refresh preview"
          onClick={onRefresh}
          className="rounded p-1 text-neutral-400 hover:bg-neutral-200/70 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
        >
          <RotateCw className="size-3.5" />
        </button>
      </div>
      <div className="w-full">{children}</div>
    </div>
  )
}
