"use client"

import * as React from "react"

export interface SegmentedTabItem {
  id: string
  label: string
  badge?: string
}

export interface SegmentedTabsProps extends React.HTMLAttributes<HTMLDivElement> {
  items: SegmentedTabItem[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
}

/** Smooth segmented pill switcher with sliding indicator capsule and keyboard navigation. */
export function SegmentedTabs({
  items,
  value,
  defaultValue,
  onValueChange,
  className,
  ...props
}: SegmentedTabsProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.id ?? "")
  const current = value ?? internal
  const activeIdx = Math.max(0, items.findIndex((x) => x.id === current))

  const select = (id: string) => {
    if (!value) setInternal(id)
    onValueChange?.(id)
  }

  return (
    <div
      role="tablist"
      className={[
        "relative inline-grid rounded-xl border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-900",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))` }}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-1 rounded-lg bg-white shadow-xs transition-transform duration-200 dark:bg-neutral-950"
        style={{
          width: `calc((100% - 8px) / ${Math.max(1, items.length)})`,
          left: 4,
          transform: `translateX(${activeIdx * 100}%)`,
        }}
      />
      {items.map((item) => {
        const active = item.id === current
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => select(item.id)}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
              active
                ? "text-neutral-900 dark:text-neutral-100"
                : "text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300"
            }`}
          >
            <span>{item.label}</span>
            {item.badge ? (
              <span className="rounded-full bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-sky-600 dark:text-sky-300">
                {item.badge}
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
