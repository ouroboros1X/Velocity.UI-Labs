"use client"

import * as React from "react"

export interface FloatingPillNavItem {
  id: string
  label: string
  badge?: string
}

export interface FloatingPillNavProps extends React.HTMLAttributes<HTMLElement> {
  items: FloatingPillNavItem[]
  activeId?: string
  onSelectItem?: (id: string) => void
  ctaLabel?: string
  onCtaClick?: () => void
}

/** Floating pill navigation bar with sliding active highlight, optional status badges and primary CTA slot. */
export function FloatingPillNav({
  items,
  activeId,
  onSelectItem,
  ctaLabel = "Get Started",
  onCtaClick,
  className,
  ...props
}: FloatingPillNavProps) {
  const [internal, setInternal] = React.useState(items[0]?.id ?? "")
  const current = activeId ?? internal

  return (
    <nav
      aria-label="Floating navigation"
      className={[
        "mx-auto inline-flex flex-wrap items-center gap-1 rounded-full border border-neutral-200 bg-white/90 p-1.5 shadow-lg backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/90",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {items.map((item) => {
        const active = item.id === current
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              if (!activeId) setInternal(item.id)
              onSelectItem?.(item.id)
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              active
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-900"
            }`}
          >
            <span>{item.label}</span>
            {item.badge ? (
              <span className="rounded-full bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-sky-600 dark:text-sky-300">
                {item.badge}
              </span>
            ) : null}
          </button>
        )
      })}
      {ctaLabel ? (
        <button
          type="button"
          onClick={onCtaClick}
          className="ml-1 rounded-full bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-600"
        >
          {ctaLabel}
        </button>
      ) : null}
    </nav>
  )
}
