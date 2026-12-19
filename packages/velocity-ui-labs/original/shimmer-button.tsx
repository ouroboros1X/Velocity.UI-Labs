"use client"

import * as React from "react"

export type ShimmerButtonVariant = "shimmer" | "shiny" | "pulse" | "ripple"

export interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ShimmerButtonVariant
  shimmerColor?: string
  pulseColor?: string
  children: React.ReactNode
}

/** Animated CTA button supporting sweeping conic shimmer, glossy sheen, ambient pulse ring and interactive click ripples. */
export function ShimmerButton({
  variant = "shimmer",
  shimmerColor = "#38bdf8",
  pulseColor = "rgba(56, 189, 248, 0.45)",
  className,
  children,
  onClick,
  ...props
}: ShimmerButtonProps) {
  const [ripples, setRipples] = React.useState<{ id: number; x: number; y: number }[]>([])
  const idRef = React.useRef(0)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (variant === "ripple") {
      const rect = e.currentTarget.getBoundingClientRect()
      const id = ++idRef.current
      setRipples((r) => [...r.slice(-4), { id, x: e.clientX - rect.left, y: e.clientY - rect.top }])
      window.setTimeout(() => {
        setRipples((r) => r.filter((x) => x.id !== id))
      }, 650)
    }
    onClick?.(e)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={[
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-xs font-semibold transition active:scale-[0.98]",
        variant === "shiny"
          ? "border border-neutral-300 bg-white text-neutral-900 shadow-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
          : "bg-neutral-950 text-white shadow-md dark:bg-neutral-100 dark:text-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {variant === "shimmer" ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[100%] opacity-75"
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg, transparent 280deg, ${shimmerColor} 325deg, transparent 360deg)`,
            animation: "vui-shimmer-spin 3.2s linear infinite",
          }}
        />
      ) : null}

      {variant === "shimmer" ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[1.5px] rounded-full bg-neutral-950 dark:bg-neutral-100"
        />
      ) : null}

      {variant === "shiny" ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full dark:via-white/15"
        />
      ) : null}

      {variant === "pulse" ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full animate-ping opacity-30"
          style={{ backgroundColor: pulseColor }}
        />
      ) : null}

      {variant === "ripple" &&
        ripples.map((rp) => (
          <span
            key={rp.id}
            aria-hidden="true"
            className="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/50"
            style={{
              left: rp.x,
              top: rp.y,
              animation: "vui-btn-ripple 650ms ease-out forwards",
            }}
          />
        ))}

      <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
      <style>{`
        @keyframes vui-shimmer-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes vui-btn-ripple { from { transform: translate(-50%, -50%) scale(0); opacity: 0.75; } to { transform: translate(-50%, -50%) scale(12); opacity: 0; } }
      `}</style>
    </button>
  )
}
