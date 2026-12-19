"use client"

import * as React from "react"
import { X } from "lucide-react"

export interface StickyBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  dismissible?: boolean
  defaultOpen?: boolean
  onDismiss?: () => void
  actionLabel?: string
  actionHref?: string
  onAction?: () => void
}

/** Dismissible sticky announcement banner with optional action trigger and light/dark styling. */
export function StickyBanner({
  dismissible = true,
  defaultOpen = true,
  onDismiss,
  actionLabel,
  actionHref,
  onAction,
  className,
  children,
  ...props
}: StickyBannerProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  if (!open) return null

  return (
    <div
      role="region"
      aria-label="Announcement"
      className={[
        "sticky top-0 z-30 flex w-full items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-neutral-950 px-4 py-2.5 text-xs text-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
        <div className="min-w-0 truncate font-medium">{children}</div>
        {actionLabel ? (
          actionHref ? (
            <a
              href={actionHref}
              className="inline-flex shrink-0 items-center rounded-md bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white hover:bg-white/25"
            >
              {actionLabel}
            </a>
          ) : (
            <button
              type="button"
              onClick={onAction}
              className="inline-flex shrink-0 items-center rounded-md bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white hover:bg-white/25"
            >
              {actionLabel}
            </button>
          )
        ) : null}
      </div>

      {dismissible ? (
        <button
          type="button"
          aria-label="Dismiss announcement"
          onClick={() => {
            setOpen(false)
            onDismiss?.()
          }}
          className="shrink-0 rounded-md p-1 text-white/70 hover:bg-white/10 hover:text-white"
        >
          <X className="size-3.5" />
        </button>
      ) : null}
    </div>
  )
}
