"use client"

import * as React from "react"

export interface LiquidGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

/** Refractive frosted glass surface with dynamic specular rim lighting tracking pointer movement. */
export function LiquidGlassCard({ className, children, onPointerMove, onPointerLeave, ...props }: LiquidGlassCardProps) {
  const [ptr, setPtr] = React.useState({ x: 50, y: 20, active: false })

  return (
    <div
      onPointerMove={(e) => {
        onPointerMove?.(e)
        const r = e.currentTarget.getBoundingClientRect()
        setPtr({
          x: ((e.clientX - r.left) / Math.max(1, r.width)) * 100,
          y: ((e.clientY - r.top) / Math.max(1, r.height)) * 100,
          active: true,
        })
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        setPtr((p) => ({ ...p, active: false }))
      }}
      className={[
        "relative overflow-hidden rounded-2xl border border-white/30 bg-white/15 p-6 shadow-xl backdrop-blur-xl dark:border-white/15 dark:bg-white/5",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: ptr.active ? 1 : 0.45,
          background: `radial-gradient(220px circle at ${ptr.x}% ${ptr.y}%, rgba(255,255,255,0.34), transparent 72%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
