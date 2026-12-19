"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface ClickSparkProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Number of short rays emitted on activation. */
  sparkCount?: number
  /** Color used for the spark rays. */
  sparkColor?: string
}

type Spark = { id: number; angle: number; distance: number }

/** A lightweight button that emits a brief radial spark burst when activated. */
export function ClickSpark({ children, sparkCount = 8, sparkColor = "currentColor", className, onClick, ...props }: ClickSparkProps) {
  const [sparks, setSparks] = React.useState<Spark[]>([])
  const nextId = React.useRef(0)
  const clearTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => () => { if (clearTimer.current) clearTimeout(clearTimer.current) }, [])

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX ? event.clientX - rect.left : rect.width / 2
    const y = event.clientY ? event.clientY - rect.top : rect.height / 2
    const id = nextId.current++
    const burst = Array.from({ length: Math.max(1, Math.min(24, sparkCount)) }, (_, index) => ({
      id: id * 32 + index,
      angle: index * (360 / Math.max(1, Math.min(24, sparkCount))) + Math.random() * 12,
      distance: 18 + Math.random() * 18,
    }))
    setSparks((current) => [...current, ...burst])
    if (clearTimer.current) clearTimeout(clearTimer.current)
    clearTimer.current = setTimeout(() => setSparks([]), 650)
    onClick?.(event)
    ;(event.currentTarget as HTMLButtonElement).style.setProperty("--spark-x", `${x}px`)
    ;(event.currentTarget as HTMLButtonElement).style.setProperty("--spark-y", `${y}px`)
  }

  return <button {...props} onClick={handleClick} className={cn("relative isolate overflow-visible", className)}>
    {children}
    <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ color: sparkColor }}>
      {sparks.map((spark) => <i key={spark.id} className="vui-click-spark" style={{ "--spark-angle": `${spark.angle}deg`, "--spark-distance": `${spark.distance}px`, left: "var(--spark-x, 50%)", top: "var(--spark-y, 50%)" } as React.CSSProperties} />)}
    </span>
    <style jsx>{`.vui-click-spark{position:absolute;width:2px;height:8px;border-radius:2px;background:currentColor;transform:translate(-50%,-50%) rotate(var(--spark-angle));animation:vui-spark-out .55s ease-out forwards}@keyframes vui-spark-out{to{opacity:0;transform:translate(-50%,-50%) rotate(var(--spark-angle)) translateY(calc(var(--spark-distance) * -1))}}@media(prefers-reduced-motion:reduce){.vui-click-spark{animation-duration:.01ms}}`}</style>
  </button>
}
