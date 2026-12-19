"use client"

import * as React from "react"

export interface ArcListItem {
  id: string
  title: string
  subtitle: string
  gradient: string
}

export interface ArcListProps extends React.HTMLAttributes<HTMLDivElement> {
  items: ArcListItem[]
}

/** Curved arc selector list rotating active titles smoothly alongside a synchronized live visual stage. */
export function ArcList({ items, className, ...props }: ArcListProps) {
  const [active, setActive] = React.useState(0)
  const current = items[active] ?? items[0]

  return (
    <div
      className={[
        "grid w-full grid-cols-1 items-center gap-6 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950 sm:grid-cols-2",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="space-y-1.5">
        {items.map((item, idx) => {
          const dist = Math.abs(idx - active)
          const indent = Math.round(Math.pow(dist, 1.5) * 8)
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(idx)}
              onMouseEnter={() => setActive(idx)}
              style={{ transform: `translateX(${indent}px)` }}
              className={`block w-full text-left transition-all duration-200 ${
                idx === active
                  ? "text-base font-bold text-neutral-900 dark:text-neutral-100"
                  : "text-xs font-medium text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
              }`}
            >
              {item.title}
            </button>
          )
        })}
      </div>

      <div
        className="flex h-48 flex-col justify-end rounded-xl p-5 text-white shadow-md transition-all duration-300"
        style={{ background: current?.gradient }}
      >
        <p className="text-sm font-bold">{current?.title}</p>
        <p className="mt-1 text-xs text-white/85">{current?.subtitle}</p>
      </div>
    </div>
  )
}
