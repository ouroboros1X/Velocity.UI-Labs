"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"

export interface MagnetCtaButtonProps {
  label?: string
  strength?: number
  onClick?: () => void
  className?: string
}

export function MagnetCtaButton({
  label = "Launch Workspace",
  strength = 0.28,
  onClick,
  className = "",
}: MagnetCtaButtonProps) {
  const [offset, setOffset] = React.useState({ x: 0, y: 0 })
  const ref = React.useRef<HTMLButtonElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setOffset({
      x: (e.clientX - (r.left + r.width / 2)) * strength,
      y: (e.clientY - (r.top + r.height / 2)) * strength,
    })
  }

  return (
    <button
      ref={ref}
      type="button"
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      onClick={onClick}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      className={`inline-flex items-center gap-2 rounded-full bg-zinc-900 dark:bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-white dark:text-zinc-900 shadow-md transition-transform duration-150 ease-out hover:shadow-lg ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  )
}
