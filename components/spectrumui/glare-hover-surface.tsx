"use client"

import * as React from "react"
import { Layers } from "lucide-react"

export interface GlareHoverSurfaceProps {
  title?: string
  subtitle?: string
  className?: string
}

export function GlareHoverSurface({
  title = "Specular Glare Card",
  subtitle = "Move your pointer across this surface to inspect the dynamic light reflection.",
  className = "",
}: GlareHoverSurfaceProps) {
  const [pos, setPos] = React.useState({ x: 50, y: 50, active: false })

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPos({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
          active: true,
        })
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative w-full max-w-xs overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 p-5 text-zinc-100 shadow-md ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(circle 140px at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.16), transparent 70%)`,
        }}
      />
      <Layers className="w-5 h-5 text-emerald-400 mb-3" />
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">{subtitle}</p>
    </div>
  )
}
