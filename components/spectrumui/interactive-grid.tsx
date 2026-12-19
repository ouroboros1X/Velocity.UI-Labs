"use client"

import * as React from "react"

export interface InteractiveGridProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "grid" | "dots" | "retro" | "flicker"
  cellSize?: number
  color?: string
  accentColor?: string
  interactive?: boolean
  perspectiveAngle?: number
  paused?: boolean
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

/** Architectural grid, dot-matrix, flickering tile and perspective retro floor backdrop with pointer cell glow. */
export function InteractiveGrid({
  variant = "grid",
  cellSize = 32,
  color = "rgba(148, 163, 184, 0.24)",
  accentColor = "#38bdf8",
  interactive = true,
  perspectiveAngle = 62,
  paused = false,
  width = "100%",
  height = "100%",
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: InteractiveGridProps) {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const [dims, setDims] = React.useState({ w: 480, h: 280 })
  const [hoverCell, setHoverCell] = React.useState<{ col: number; row: number } | null>(null)
  const [flickerCells, setFlickerCells] = React.useState<number[]>([])

  React.useEffect(() => {
    const el = hostRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      setDims({ w: Math.max(60, entry.contentRect.width), h: Math.max(60, entry.contentRect.height) })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  React.useEffect(() => {
    if (variant !== "flicker" || paused) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduced.matches) return
    const step = () => {
      const cols = Math.max(1, Math.ceil(dims.w / cellSize))
      const rows = Math.max(1, Math.ceil(dims.h / cellSize))
      const total = Math.min(200, cols * rows)
      const next = Array.from({ length: Math.min(18, Math.ceil(total * 0.14)) }, () => Math.floor(Math.random() * total))
      setFlickerCells(next)
    }
    step()
    const timer = setInterval(step, 520)
    return () => clearInterval(timer)
  }, [variant, paused, dims.w, dims.h, cellSize])

  const cols = Math.max(1, Math.ceil(dims.w / cellSize))
  const rows = Math.max(1, Math.ceil(dims.h / cellSize))

  if (variant === "retro") {
    return (
      <div
        ref={hostRef}
        className={["relative overflow-hidden", className].filter(Boolean).join(" ")}
        style={{ width, height, minHeight: 240, perspective: "360px", ...style }}
        {...props}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-[-40%] -bottom-[10%] h-[140%]"
          style={{
            transform: `rotateX(${perspectiveAngle}deg)`,
            transformOrigin: "bottom center",
            backgroundImage: `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`,
            backgroundSize: `${cellSize}px ${cellSize}px`,
            animation: paused ? "none" : "vui-retro-scroll 6s linear infinite",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 38%, black 100%)",
            maskImage: "linear-gradient(to bottom, transparent 0%, black 38%, black 100%)",
          }}
        />
        <div className="relative z-10 grid min-h-[inherit] place-items-center">{children}</div>
        <style>{`
          @keyframes vui-retro-scroll { from { background-position: 0 0; } to { background-position: 0 ${cellSize * 2}px; } }
          @media (prefers-reduced-motion: reduce) { div { animation: none !important; } }
        `}</style>
      </div>
    )
  }

  return (
    <div
      ref={hostRef}
      onPointerMove={(e) => {
        onPointerMove?.(e)
        if (!interactive) return
        const r = e.currentTarget.getBoundingClientRect()
        setHoverCell({
          col: Math.floor((e.clientX - r.left) / cellSize),
          row: Math.floor((e.clientY - r.top) / cellSize),
        })
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        setHoverCell(null)
      }}
      className={["relative overflow-hidden", className].filter(Boolean).join(" ")}
      style={{ width, height, minHeight: 240, ...style }}
      {...props}
    >
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <pattern id="vui-grid-pattern" width={cellSize} height={cellSize} patternUnits="userSpaceOnUse">
            {variant === "dots" ? (
              <circle cx={cellSize / 2} cy={cellSize / 2} r={1.6} fill={color} />
            ) : (
              <path d={`M ${cellSize} 0 L 0 0 0 ${cellSize}`} fill="none" stroke={color} strokeWidth={1} />
            )}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#vui-grid-pattern)" />
        {variant === "flicker"
          ? flickerCells.map((idx, i) => {
              const c = idx % cols
              const r = Math.floor(idx / cols) % rows
              return (
                <rect
                  key={`${idx}-${i}`}
                  x={c * cellSize + 1}
                  y={r * cellSize + 1}
                  width={cellSize - 2}
                  height={cellSize - 2}
                  fill={accentColor}
                  fillOpacity={0.18}
                  rx={3}
                />
              )
            })
          : null}
        {interactive && hoverCell ? (
          <rect
            x={hoverCell.col * cellSize + 1}
            y={hoverCell.row * cellSize + 1}
            width={cellSize - 2}
            height={cellSize - 2}
            fill={accentColor}
            fillOpacity={0.22}
            stroke={accentColor}
            strokeOpacity={0.55}
            rx={4}
          />
        ) : null}
      </svg>
      <div className="relative z-10 grid min-h-[inherit] place-items-center pointer-events-none">
        <div className="pointer-events-auto">{children}</div>
      </div>
    </div>
  )
}
