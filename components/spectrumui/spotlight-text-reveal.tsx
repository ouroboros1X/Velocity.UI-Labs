"use client"

import * as React from "react"

export interface SpotlightTextRevealProps {
  text?: string
  className?: string
}

export function SpotlightTextReveal({
  text = "VELOCITY UI",
  className = "",
}: SpotlightTextRevealProps) {
  const [pos, setPos] = React.useState({ x: 50, y: 50 })

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPos({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        })
      }}
      className={`relative flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 px-8 py-6 select-none overflow-hidden ${className}`}
    >
      <span
        className="text-2xl sm:text-3xl font-black tracking-tight bg-clip-text text-transparent transition-all duration-75"
        style={{
          backgroundImage: `radial-gradient(circle 90px at ${pos.x}% ${pos.y}%, #34d399 0%, #e4e4e7 45%, #3f3f46 100%)`,
        }}
      >
        {text}
      </span>
    </div>
  )
}
