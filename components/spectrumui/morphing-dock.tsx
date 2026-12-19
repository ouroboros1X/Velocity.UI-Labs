"use client"

import * as React from "react"

export interface MorphingDockItem {
  id: string
  label: string
  icon: React.ReactNode
  panel?: React.ReactNode
}

export interface MorphingDockProps extends React.HTMLAttributes<HTMLDivElement> {
  items: readonly MorphingDockItem[]
  defaultActiveId?: string | null
}

/** Magnifying interactive icon dock that smoothly expands into contextual panels when an item is selected. */
export function MorphingDock({
  items,
  defaultActiveId = null,
  className,
  ...props
}: MorphingDockProps) {
  const [activeId, setActiveId] = React.useState<string | null>(defaultActiveId)
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null)

  const activeItem = items.find((i) => i.id === activeId) ?? null

  return (
    <div className={["inline-flex flex-col items-center gap-2", className].filter(Boolean).join(" ")} {...props}>
      {activeItem?.panel ? (
        <div
          role="region"
          aria-label={activeItem.label}
          className="w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-4 text-xs text-neutral-900 shadow-lg transition-all duration-200 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
        >
          <div className="mb-2 flex items-center justify-between border-b border-neutral-200 pb-2 dark:border-neutral-800">
            <span className="font-semibold">{activeItem.label}</span>
            <button
              type="button"
              onClick={() => setActiveId(null)}
              className="rounded px-1.5 py-0.5 text-[11px] text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              Close
            </button>
          </div>
          {activeItem.panel}
        </div>
      ) : null}

      <nav
        aria-label="Morphing dock"
        onMouseLeave={() => setHoveredIdx(null)}
        className="inline-flex items-end gap-2 rounded-2xl border border-neutral-200 bg-white/90 px-3 py-2 shadow-md backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/90"
      >
        {items.map((item, idx) => {
          const dist = hoveredIdx === null ? 3 : Math.abs(hoveredIdx - idx)
          const scale = dist === 0 ? 1.28 : dist === 1 ? 1.12 : 1
          const isActive = activeId === item.id

          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => setActiveId((prev) => (prev === item.id ? null : item.id))}
              aria-label={item.label}
              aria-expanded={item.panel ? isActive : undefined}
              title={item.label}
              style={{ transform: `scale(${scale})` }}
              className={[
                "relative flex size-10 origin-bottom items-center justify-center rounded-xl border transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400",
                isActive
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-950"
                  : "border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800",
              ].join(" ")}
            >
              {item.icon}
              {isActive ? <span className="absolute -bottom-1.5 size-1 rounded-full bg-current" aria-hidden="true" /> : null}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
