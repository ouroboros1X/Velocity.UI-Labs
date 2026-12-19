"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"

export interface CardStackItem {
  id: string
  title: string
  subtitle?: string
  content: React.ReactNode
  badge?: string
}

export type CardStackMode = "cycle" | "fan"

export interface CardStackProps extends React.HTMLAttributes<HTMLDivElement> {
  items: CardStackItem[]
  mode?: CardStackMode
  autoCycleMs?: number
}

/** Interactive stacked and hover-fanned card deck supporting click-to-cycle ordering and spring depth offsets. */
export function CardStack({
  items,
  mode = "cycle",
  autoCycleMs = 4500,
  className,
  ...props
}: CardStackProps) {
  const [order, setOrder] = React.useState(() => items.map((_, i) => i))
  const [hovered, setHovered] = React.useState(false)

  React.useEffect(() => {
    setOrder(items.map((_, i) => i))
  }, [items])

  const advance = React.useCallback(() => {
    setOrder((prev) => (prev.length > 1 ? [...prev.slice(1), prev[0]] : prev))
  }, [])

  React.useEffect(() => {
    if (mode !== "cycle" || autoCycleMs <= 0 || hovered || items.length < 2) return
    const timer = window.setInterval(advance, autoCycleMs)
    return () => window.clearInterval(timer)
  }, [mode, autoCycleMs, hovered, items.length, advance])

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={["relative mx-auto h-64 w-full max-w-sm select-none", className].filter(Boolean).join(" ")}
      {...props}
    >
      {order.map((itemIdx, pos) => {
        const item = items[itemIdx]
        if (!item) return null
        const fanAngle = mode === "fan" ? (pos - (order.length - 1) / 2) * (hovered ? 11 : 4) : 0
        const fanShiftX = mode === "fan" ? (pos - (order.length - 1) / 2) * (hovered ? 28 : 10) : 0
        const stackOffsetY = mode === "cycle" ? pos * -10 : Math.abs(pos - (order.length - 1) / 2) * 4
        const scale = mode === "cycle" ? 1 - pos * 0.045 : 1 - pos * 0.02

        return (
          <div
            key={item.id}
            role="button"
            tabIndex={pos === 0 ? 0 : -1}
            onClick={advance}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                advance()
              }
            }}
            className="absolute inset-x-0 bottom-0 flex h-52 cursor-pointer flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-lg transition-all duration-300 dark:border-neutral-800 dark:bg-neutral-950"
            style={{
              zIndex: order.length - pos,
              transform: `translateX(${fanShiftX}px) translateY(${stackOffsetY}px) rotate(${fanAngle}deg) scale(${scale})`,
              opacity: pos > 3 ? 0 : 1 - pos * 0.1,
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                {item.badge ? (
                  <span className="mb-1 inline-block rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
                    {item.badge}
                  </span>
                ) : null}
                <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {item.title}
                </h3>
                {item.subtitle ? (
                  <p className="text-[11px] text-neutral-500">{item.subtitle}</p>
                ) : null}
              </div>
              <ArrowRight className="size-4 text-neutral-400" />
            </div>
            <div className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
              {item.content}
            </div>
          </div>
        )
      })}
    </div>
  )
}
