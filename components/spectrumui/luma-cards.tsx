"use client"

import * as React from "react"

export type LumaCardEffect = "parallax" | "chroma" | "flame" | "warp"

export interface LumaCardsProps extends React.HTMLAttributes<HTMLDivElement> {
  effect?: LumaCardEffect
  title: string
  subtitle: string
  badge?: string
  accentColor?: string
}

/** Multi-effect interactive showcase card supporting 3D parallax depth, chromatic aberration edges, rising shader aura and warp bulge. */
export function LumaCards({
  effect = "parallax",
  title,
  subtitle,
  badge = "Interactive",
  accentColor = "#38bdf8",
  className,
  ...props
}: LumaCardsProps) {
  const [ptr, setPtr] = React.useState({ x: 0.5, y: 0.5, active: false })

  const rx = ptr.active ? (0.5 - ptr.y) * 14 : 0
  const ry = ptr.active ? (ptr.x - 0.5) * 14 : 0

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPtr({
          x: (e.clientX - r.left) / Math.max(1, r.width),
          y: (e.clientY - r.top) / Math.max(1, r.height),
          active: true,
        })
      }}
      onPointerLeave={() => setPtr({ x: 0.5, y: 0.5, active: false })}
      className={[
        "relative mx-auto flex h-56 w-full max-w-sm flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 p-6 text-white transition-transform duration-200 dark:border-neutral-800",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        transform:
          effect === "warp" && ptr.active
            ? `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`
            : `perspective(800px) rotateX(${rx * 0.7}deg) rotateY(${ry * 0.7}deg)`,
        boxShadow:
          effect === "chroma" && ptr.active
            ? `${(ptr.x - 0.5) * 12}px 0 0 rgba(244,63,94,0.45), ${(0.5 - ptr.x) * 12}px 0 0 rgba(56,189,248,0.45)`
            : undefined,
      }}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: ptr.active || effect === "flame" ? 0.65 : 0.25,
          background:
            effect === "flame"
              ? `radial-gradient(circle at ${ptr.x * 100}% 100%, #f9731688, ${accentColor}33 50%, transparent 80%)`
              : `radial-gradient(circle 190px at ${ptr.x * 100}% ${ptr.y * 100}%, ${accentColor}55, transparent 80%)`,
        }}
      />

      <div
        className="relative z-10 transition-transform duration-200"
        style={{
          transform: effect === "parallax" && ptr.active ? `translate(${(ptr.x - 0.5) * 10}px, ${(ptr.y - 0.5) * 10}px)` : undefined,
        }}
      >
        <span className="inline-block rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
          {badge}
        </span>
      </div>

      <div
        className="relative z-10 transition-transform duration-200"
        style={{
          transform: effect === "parallax" && ptr.active ? `translate(${(ptr.x - 0.5) * 18}px, ${(ptr.y - 0.5) * 14}px)` : undefined,
        }}
      >
        <h3 className="text-base font-bold">{title}</h3>
        <p className="mt-1 text-xs text-neutral-300">{subtitle}</p>
      </div>
    </div>
  )
}
