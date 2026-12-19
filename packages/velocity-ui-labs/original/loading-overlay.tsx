"use client"

import * as React from "react"
import { Loader2 } from "lucide-react"

export interface LoadingOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  visible: boolean
  label?: string
  blurPx?: number
  children: React.ReactNode
}

/** Scoped translucent backdrop and centered spinner overlay blocking pointer actions during async transitions. */
export function LoadingOverlay({
  visible,
  label = "Syncing registry...",
  blurPx = 3,
  className,
  children,
  ...props
}: LoadingOverlayProps) {
  return (
    <div
      aria-busy={visible}
      className={["relative overflow-hidden rounded-2xl", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
      {visible ? (
        <div
          role="status"
          className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-white/70 text-neutral-900 dark:bg-neutral-950/75 dark:text-neutral-100"
          style={{ backdropFilter: `blur(${blurPx}px)` }}
        >
          <Loader2 className="size-5 animate-spin text-sky-500" />
          {label ? <span className="text-xs font-medium">{label}</span> : null}
        </div>
      ) : null}
    </div>
  )
}
