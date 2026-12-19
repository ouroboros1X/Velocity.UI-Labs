"use client"

import * as React from "react"

export interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number
  range?: number
  shimmer?: boolean
}

/** Tactile magnetic button that subtly pulls toward the pointer and springs back on release. */
export function MagneticButton({
  strength = 0.35,
  range = 90,
  shimmer = true,
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: MagneticButtonProps) {
  const btnRef = React.useRef<HTMLButtonElement>(null)
  const [offset, setOffset] = React.useState({ x: 0, y: 0 })

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(e)
    if (e.pointerType === "touch") return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduced.matches) return
    const el = btnRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    if (Math.hypot(dx, dy) <= range) {
      setOffset({ x: dx * strength, y: dy * strength })
    }
  }

  const handleLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(e)
    setOffset({ x: 0, y: 0 })
  }

  return (
    <button
      ref={btnRef}
      type={props.type ?? "button"}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)" : "transform 80ms linear",
        ...style,
      }}
      className={[
        "group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-neutral-900 px-5 py-2.5 text-xs font-medium text-white shadow-sm hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 disabled:opacity-50 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {shimmer ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full dark:via-black/15"
        />
      ) : null}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  )
}
