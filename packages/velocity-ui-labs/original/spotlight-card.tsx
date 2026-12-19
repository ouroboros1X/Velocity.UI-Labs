"use client"

import * as React from "react"

export type SpotlightCardVariant = "spotlight" | "neon" | "glare" | "glowing-border"

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SpotlightCardVariant
  spotlightColor?: string
  accentColor?: string
  children: React.ReactNode
}

/** Interactive pointer-lit feature card supporting radial spotlight, neon edge aura, subtle tilt glare and tracing glow borders. */
export function SpotlightCard({
  variant = "spotlight",
  spotlightColor = "rgba(56, 189, 248, 0.22)",
  accentColor = "#a855f7",
  className,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: SpotlightCardProps) {
  const [pos, setPos] = React.useState<{ x: number; y: number; rx: number; ry: number; active: boolean }>({
    x: 50,
    y: 50,
    rx: 0,
    ry: 0,
    active: false,
  })

  return (
    <div
      onPointerMove={(e) => {
        onPointerMove?.(e)
        const r = e.currentTarget.getBoundingClientRect()
        const nx = (e.clientX - r.left) / Math.max(1, r.width)
        const ny = (e.clientY - r.top) / Math.max(1, r.height)
        setPos({
          x: nx * 100,
          y: ny * 100,
          rx: (0.5 - ny) * 8,
          ry: (nx - 0.5) * 8,
          active: true,
        })
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        setPos((p) => ({ ...p, rx: 0, ry: 0, active: false }))
      }}
      className={[
        "relative overflow-hidden rounded-2xl border p-6 transition-transform duration-200",
        variant === "neon"
          ? "border-purple-400/50 bg-neutral-950 text-white shadow-[0_0_28px_rgba(168,85,247,0.22)]"
          : "border-neutral-200 bg-white text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        transform:
          variant === "glare" && pos.active
            ? `perspective(800px) rotateX(${pos.rx}deg) rotateY(${pos.ry}deg)`
            : undefined,
      }}
      {...props}
    >
      {/* Pointer Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${pos.x}% ${pos.y}%, ${spotlightColor}, transparent 75%)`,
        }}
      />

      {variant === "glowing-border" && pos.active ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1.5px]"
          style={{
            background: `radial-gradient(180px circle at ${pos.x}% ${pos.y}%, ${accentColor}, transparent 70%)`,
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
      ) : null}

      <div className="relative z-10">{children}</div>
    </div>
  )
}
