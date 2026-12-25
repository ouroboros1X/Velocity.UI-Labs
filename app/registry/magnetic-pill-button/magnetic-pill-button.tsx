"use client"

import * as React from "react"

export function MagneticPillButton({ label = "Explore Velocity" }: { label?: string }) {
  const [offset, setOffset] = React.useState({ x: 0, y: 0 })

  return (
    <button
      type="button"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setOffset({
          x: ((e.clientX - r.left) / r.width - 0.5) * 14,
          y: ((e.clientY - r.top) / r.height - 0.5) * 10,
        })
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      className="rounded-full bg-zinc-900 dark:bg-zinc-100 px-5 py-2.5 text-xs font-semibold text-white dark:text-zinc-900 transition-transform duration-150 ease-out shadow-md"
    >
      {label}
    </button>
  )
}
