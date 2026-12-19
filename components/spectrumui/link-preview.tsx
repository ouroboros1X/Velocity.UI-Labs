"use client"

import * as React from "react"
import { ArrowUpRight } from "lucide-react"

export interface LinkPreviewProps extends React.HTMLAttributes<HTMLSpanElement> {
  href: string
  title: string
  description?: string
  domain?: string
  previewImageSrc?: string
  children: React.ReactNode
}

/** Accessible inline link trigger revealing an elevated preview card on hover or keyboard focus. */
export function LinkPreview({
  href,
  title,
  description,
  domain,
  previewImageSrc,
  className,
  children,
  ...props
}: LinkPreviewProps) {
  const [open, setOpen] = React.useState(false)

  return (
    <span
      className={["relative inline-block", className].filter(Boolean).join(" ")}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      {...props}
    >
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-0.5 font-medium underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-900 dark:hover:decoration-white"
      >
        {children}
        <ArrowUpRight className="size-3 opacity-70" aria-hidden="true" />
      </a>

      {open ? (
        <div
          role="tooltip"
          className="absolute bottom-full left-1/2 z-40 mb-2 w-64 -translate-x-1/2 overflow-hidden rounded-xl border border-neutral-200 bg-white p-2.5 text-left text-neutral-900 shadow-xl dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
        >
          {previewImageSrc ? (
            <img src={previewImageSrc} alt={title} className="mb-2 h-28 w-full rounded-lg object-cover" />
          ) : (
            <div className="mb-2 flex h-20 w-full items-center justify-center rounded-lg bg-gradient-to-br from-sky-500/20 via-violet-500/20 to-fuchsia-500/20 text-[11px] font-medium text-neutral-600 dark:text-neutral-300">
              {domain ?? new URL(href, "https://velocityui.dev").hostname}
            </div>
          )}
          <p className="truncate text-xs font-semibold">{title}</p>
          {description ? <p className="mt-0.5 line-clamp-2 text-[11px] text-neutral-500">{description}</p> : null}
        </div>
      ) : null}
    </span>
  )
}
