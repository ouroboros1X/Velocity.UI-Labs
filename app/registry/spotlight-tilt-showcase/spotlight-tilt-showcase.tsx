"use client"

import * as React from "react"
import { Layers } from "lucide-react"

export function SpotlightTiltShowcase() {
  const [coords, setCoords] = React.useState({ x: 50, y: 50, rx: 0, ry: 0 })

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const x = ((e.clientX - r.left) / r.width) * 100
        const y = ((e.clientY - r.top) / r.height) * 100
        const ry = ((x - 50) / 50) * 8
        const rx = -((y - 50) / 50) * 8
        setCoords({ x, y, rx, ry })
      }}
      onMouseLeave={() => setCoords({ x: 50, y: 50, rx: 0, ry: 0 })}
      style={{
        transform: `perspective(800px) rotateX(${coords.rx}deg) rotateY(${coords.ry}deg)`,
      }}
      className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 transition-transform duration-150"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background: `radial-gradient(240px circle at ${coords.x}% ${coords.y}%, rgba(56,189,248,0.18), transparent 70%)`,
        }}
      />
      <div className="relative z-10 space-y-2">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-500">
          <Layers className="h-4 w-4" />
        </span>
        <h3 className="text-sm font-semibold">Velocity Spatial Surface</h3>
        <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          Pointer-reactive spotlight paired with hardware-accelerated 3D perspective tilt.
        </p>
      </div>
    </div>
  )
}
