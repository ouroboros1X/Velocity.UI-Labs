"use client"

import * as React from "react"

export interface ParallaxPillItem {
  label: string
  depth?: number
  color?: string
}

export interface ParallaxPillsProps extends React.HTMLAttributes<HTMLDivElement> {
  pills: ParallaxPillItem[]
}

/** Staggered interactive pill cloud shifting at distinct depth multipliers as the pointer moves across the surface. */
export function ParallaxPills({ pills, className, ...props }: ParallaxPillsProps) {
  const [ptr, setPtr] = React.useState({ x: 0, y: 0 })

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPtr({
          x: (e.clientX - r.left) / Math.max(1, r.width) - 0.5,
          y: (e.clientY - r.top) / Math.max(1, r.height) - 0.5,
        })
      }}
      onPointerLeave={() => setPtr({ x: 0, y: 0 })}
      className={[
        "flex min-h-44 w-full flex-wrap items-center justify-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {pills.map((pill, idx) => {
        const depth = pill.depth ?? (1 + (idx % 3) * 0.7)
        const tx = Math.round(ptr.x * 24 * depth)
        const ty = Math.round(ptr.y * 18 * depth)
        const rot = Math.round(ptr.x * 8 * (idx % 2 === 0 ? 1 : -1))
        return (
          <span
            key={pill.label}
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-800 shadow-xs transition-transform duration-150 ease-out dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
            style={{ transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)` }}
          >
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: pill.color || "#38bdf8" }}
            />
            {pill.label}
          </span>
        )
      })}
    </div>
  )
}
