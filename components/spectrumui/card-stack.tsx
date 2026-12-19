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
  const [hoveredCard, setHoveredCard] = React.useState<number | null>(null)
  const [dragOffset, setDragOffset] = React.useState(0)
  const [focused, setFocused] = React.useState(false)
  const drag = React.useRef<{ id: number; x: number; y: number } | null>(null)
  const handledPointer = React.useRef(false)

  React.useEffect(() => {
    setOrder(items.map((_, i) => i))
  }, [items])

  const advance = React.useCallback(() => {
    setOrder((prev) => (prev.length > 1 ? [...prev.slice(1), prev[0]] : prev))
  }, [])

  React.useEffect(() => {
    if (mode !== "cycle" || autoCycleMs <= 0 || hovered || focused || dragOffset || items.length < 2) return
    const timer = window.setInterval(advance, autoCycleMs)
    return () => window.clearInterval(timer)
  }, [mode, autoCycleMs, hovered, focused, dragOffset, items.length, advance])

  return (
    <div
      {...props}
      onPointerDownCapture={(event) => {
        handledPointer.current = false
        props.onPointerDownCapture?.(event)
      }}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setHoveredCard(null) }}
      className={["relative mx-auto h-64 w-full max-w-sm select-none", className].filter(Boolean).join(" ")}
    >
      {order.map((itemIdx, pos) => {
        const item = items[itemIdx]
        if (!item) return null
        const isHoveredCard = mode === "fan" && hoveredCard === pos
        const fanDistance = hoveredCard === null ? pos - (order.length - 1) / 2 : pos - hoveredCard
        const fanAngle = mode === "fan" ? (isHoveredCard ? 0 : fanDistance * (hoveredCard === null ? (hovered ? 11 : 4) : 13)) : 0
        const fanShiftX = mode === "fan" ? (isHoveredCard ? 0 : fanDistance * (hoveredCard === null ? (hovered ? 28 : 10) : 34)) : 0
        const stackOffsetY = mode === "cycle" ? pos * -10 : (isHoveredCard ? -14 : Math.abs(fanDistance) * (hoveredCard === null ? 4 : 7))
        const scale = mode === "cycle" ? 1 - pos * 0.045 : 1 - pos * 0.02
        const canDrag = mode === "cycle" && pos === 0 && order.length > 1
        const offset = canDrag ? dragOffset : 0

        return (
          <div
            key={item.id}
            role="button"
            tabIndex={pos === 0 ? 0 : -1}
            onClick={(event) => {
              if (event.detail > 0 && handledPointer.current) return
              if (!(event.target as Element).closest("a,button,input,select,textarea,[contenteditable]")) advance()
            }}
            onPointerDown={(event) => {
              if (!canDrag || !event.isPrimary || event.button !== 0 || (event.target as Element).closest("a,button,input,select,textarea,[contenteditable]")) return
              drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
              event.currentTarget.setPointerCapture(event.pointerId)
            }}
            onPointerMove={(event) => {
              const start = drag.current
              if (start?.id !== event.pointerId) return
              const x = event.clientX - start.x
              const y = event.clientY - start.y
              setDragOffset(Math.abs(x) > Math.abs(y) ? Math.max(-100, Math.min(100, x)) : 0)
            }}
            onPointerUp={(event) => {
              const start = drag.current
              if (start?.id !== event.pointerId) return
              drag.current = null
              handledPointer.current = true
              setDragOffset(0)
              const x = Math.abs(event.clientX - start.x)
              const y = Math.abs(event.clientY - start.y)
              if ((x < 8 && y < 8) || (x >= 48 && x > y * 1.25)) advance()
            }}
            onLostPointerCapture={(event) => {
              if (drag.current?.id !== event.pointerId) return
              drag.current = null
              setDragOffset(0)
            }}
            onMouseEnter={() => setHoveredCard(pos)}
            onFocus={() => setHoveredCard(pos)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                advance()
              }
            }}
            className={`absolute inset-x-0 bottom-0 flex h-52 flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-lg transition-all duration-500 [transition-timing-function:cubic-bezier(.2,.85,.25,1.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 motion-reduce:transition-none dark:border-neutral-800 dark:bg-neutral-950 ${canDrag ? "touch-pan-y cursor-grab active:cursor-grabbing" : "cursor-pointer"}`}
            style={{
              zIndex: isHoveredCard ? order.length + 1 : order.length - pos,
              transform: `translateX(${fanShiftX + offset}px) translateY(${stackOffsetY}px) rotate(${fanAngle + offset * 0.1}deg) scale(${isHoveredCard ? 1.045 : scale})`,
              transitionDuration: offset ? "0ms" : undefined,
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
