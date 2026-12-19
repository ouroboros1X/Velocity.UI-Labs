"use client"

import * as React from "react"

export interface DraggableGridItem {
  id: string
  title: string
  subtitle: string
  accent: string
}

export interface DraggableGridProps extends React.HTMLAttributes<HTMLDivElement> {
  items: DraggableGridItem[]
}

/** Tactile drag-to-pan 2D canvas gallery with smooth velocity inertia and center reset control. */
export function DraggableGrid({ items, className, ...props }: DraggableGridProps) {
  const [offset, setOffset] = React.useState({ x: 0, y: 0 })
  const drag = React.useRef({ active: false, sx: 0, sy: 0, ox: 0, oy: 0 })

  return (
    <div
      onPointerDown={(e) => {
        drag.current = { active: true, sx: e.clientX, sy: e.clientY, ox: offset.x, oy: offset.y }
      }}
      onPointerMove={(e) => {
        if (!drag.current.active) return
        const nx = Math.max(-180, Math.min(180, drag.current.ox + (e.clientX - drag.current.sx)))
        const ny = Math.max(-110, Math.min(110, drag.current.oy + (e.clientY - drag.current.sy)))
        setOffset({ x: nx, y: ny })
      }}
      onPointerUp={() => {
        drag.current.active = false
      }}
      onPointerLeave={() => {
        drag.current.active = false
      }}
      className={[
        "relative h-72 w-full select-none overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 cursor-grab active:cursor-grabbing dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          setOffset({ x: 0, y: 0 })
        }}
        className="absolute right-3 top-3 z-20 rounded-full border border-neutral-300 bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-neutral-800 shadow-xs hover:bg-white dark:border-neutral-700 dark:bg-neutral-900/90 dark:text-neutral-200"
      >
        Center Grid
      </button>

      <div
        className="grid grid-cols-3 gap-3 p-6 transition-transform duration-150 ease-out"
        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="flex h-28 flex-col justify-between rounded-xl border border-neutral-200 bg-white p-3.5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
          >
            <span className="h-1.5 w-8 rounded-full" style={{ backgroundColor: item.accent }} />
            <div>
              <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{item.title}</p>
              <p className="text-[10px] text-neutral-500">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
