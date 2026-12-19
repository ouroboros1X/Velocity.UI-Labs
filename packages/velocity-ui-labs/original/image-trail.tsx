"use client"

import * as React from "react"

export interface ImageTrailProps extends React.HTMLAttributes<HTMLDivElement> {
  cards?: { label: string; gradient: string }[]
}

const DEFAULT_TRAIL = [
  { label: "01", gradient: "linear-gradient(135deg,#0ea5e9,#2563eb)" },
  { label: "02", gradient: "linear-gradient(135deg,#8b5cf6,#d946ef)" },
  { label: "03", gradient: "linear-gradient(135deg,#10b981,#059669)" },
  { label: "04", gradient: "linear-gradient(135deg,#f59e0b,#ea580c)" },
]

/** Pointer-spawned decaying card trail leaving rotated visual snapshots along cursor movement. */
export function ImageTrail({ cards = DEFAULT_TRAIL, className, onPointerMove, ...props }: ImageTrailProps) {
  const [stamps, setStamps] = React.useState<{ id: number; x: number; y: number; rot: number; cardIdx: number }[]>([])
  const ref = React.useRef({ lastX: 0, lastY: 0, id: 0 })

  return (
    <div
      onPointerMove={(e) => {
        onPointerMove?.(e)
        const rect = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        if (Math.hypot(x - ref.current.lastX, y - ref.current.lastY) < 36) return
        ref.current.lastX = x
        ref.current.lastY = y
        const id = ++ref.current.id
        const rot = ((id % 5) - 2) * 7
        setStamps((prev) => [...prev.slice(-7), { id, x, y, rot, cardIdx: id % cards.length }])
      }}
      className={[
        "relative flex h-60 w-full select-none items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <p className="pointer-events-none text-xs font-medium text-neutral-500">
        Move cursor across the surface to spawn trail snapshots
      </p>
      {stamps.map((s) => {
        const card = cards[s.cardIdx]
        return (
          <div
            key={s.id}
            aria-hidden="true"
            className="pointer-events-none absolute flex h-20 w-16 -translate-x-1/2 -translate-y-1/2 items-end rounded-xl border border-white/25 p-2 text-[10px] font-bold text-white shadow-lg transition-all duration-300"
            style={{
              left: s.x,
              top: s.y,
              background: card.gradient,
              transform: `translate(-50%, -50%) rotate(${s.rot}deg)`,
            }}
          >
            {card.label}
          </div>
        )
      })}
    </div>
  )
}
