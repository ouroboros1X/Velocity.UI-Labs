"use client"

import * as React from "react"

export type CursorSuiteMode =
  | "drafting"
  | "glass"
  | "gyroscope"
  | "collaborator"
  | "smooth"
  | "confetti"
  | "ascii"

export interface CursorSuiteProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: CursorSuiteMode
  label?: string
  accentColor?: string
  children: React.ReactNode
}

/** Scoped interactive custom cursor showcase supporting drafting crosshairs, refractive lens, directional gyroscope, collaborator pointer, spring ring, confetti bursts and ASCII trail. */
export function CursorSuite({
  mode = "drafting",
  label = "Alex · Design",
  accentColor = "#38bdf8",
  className,
  children,
  onPointerMove,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  ...props
}: CursorSuiteProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const [pos, setPos] = React.useState<{ x: number; y: number; active: boolean }>({
    x: 160,
    y: 110,
    active: false,
  })
  const [measureStart, setMeasureStart] = React.useState<{ x: number; y: number } | null>(null)
  const [angle, setAngle] = React.useState(-35)
  const [trail, setTrail] = React.useState<{ id: number; x: number; y: number; ch: string; c: string }[]>([])
  const lastRef = React.useRef({ x: 160, y: 110, id: 0 })

  const palette = ["#38bdf8", "#a855f7", "#34d399", "#fbbf24"]
  const glyphs = ["#", "*", "+", "~", "%", "@"]

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    if (e.pointerType === "touch" || !host.current) return
    const rect = host.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left))
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top))
    const dx = x - lastRef.current.x
    const dy = y - lastRef.current.y
    if (Math.hypot(dx, dy) > 2) {
      setAngle((Math.atan2(dy, dx) * 180) / Math.PI + 90)
    }
    if ((mode === "confetti" || mode === "ascii") && Math.hypot(dx, dy) > 10) {
      const nextId = ++lastRef.current.id
      const entry = {
        id: nextId,
        x,
        y,
        ch: glyphs[nextId % glyphs.length],
        c: palette[nextId % palette.length],
      }
      setTrail((prev) => [...prev.slice(-16), entry])
    }
    lastRef.current.x = x
    lastRef.current.y = y
    setPos({ x, y, active: true })
  }

  return (
    <div
      ref={host}
      onPointerMove={handleMove}
      onPointerDown={(e) => {
        onPointerDown?.(e)
        if (mode === "drafting" && host.current) {
          const rect = host.current.getBoundingClientRect()
          setMeasureStart({ x: e.clientX - rect.left, y: e.clientY - rect.top })
        }
      }}
      onPointerUp={(e) => {
        onPointerUp?.(e)
        setMeasureStart(null)
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        setPos((p) => ({ ...p, active: false }))
        setMeasureStart(null)
      }}
      className={[
        "relative overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
        pos.active ? "cursor-none" : "cursor-default",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}

      {/* Trail Particles */}
      {(mode === "confetti" || mode === "ascii") &&
        trail.map((item) => (
          <span
            key={item.id}
            aria-hidden="true"
            className="pointer-events-none absolute font-mono text-xs font-bold transition-opacity duration-500"
            style={{ left: item.x, top: item.y, color: item.c, transform: "translate(-50%, -50%)" }}
          >
            {mode === "ascii" ? item.ch : "▪"}
          </span>
        ))}

      {/* Drafting Rulers + Drag Measure */}
      {pos.active && mode === "drafting" ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-y-0 w-px bg-sky-500/40" style={{ left: pos.x }} />
          <div className="absolute inset-x-0 h-px bg-sky-500/40" style={{ top: pos.y }} />
          {measureStart ? (
            <div
              className="absolute border border-sky-400 bg-sky-500/10"
              style={{
                left: Math.min(measureStart.x, pos.x),
                top: Math.min(measureStart.y, pos.y),
                width: Math.abs(pos.x - measureStart.x),
                height: Math.abs(pos.y - measureStart.y),
              }}
            />
          ) : null}
          <span
            className="absolute rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-[10px] text-sky-300 shadow"
            style={{ left: Math.min(pos.x + 10, 220), top: Math.max(8, pos.y - 24) }}
          >
            {measureStart
              ? `${Math.round(Math.abs(pos.x - measureStart.x))}×${Math.round(Math.abs(pos.y - measureStart.y))}`
              : `${Math.round(pos.x)}, ${Math.round(pos.y)}`}
          </span>
        </div>
      ) : null}

      {/* Floating Cursor Visuals */}
      {pos.active && mode === "glass" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute size-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 bg-white/10 shadow-lg backdrop-blur-[2px]"
          style={{ left: pos.x, top: pos.y, boxShadow: `0 0 24px ${accentColor}33` }}
        />
      ) : null}

      {pos.active && mode === "smooth" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-100 ease-out"
          style={{ left: pos.x, top: pos.y, borderColor: accentColor }}
        >
          <span
            className="absolute left-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
        </div>
      ) : null}

      {pos.active && mode === "gyroscope" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute size-6 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
          style={{ left: pos.x, top: pos.y, transform: `translate(-50%, -50%) rotate(${angle}deg)` }}
        >
          <polygon points="12,2 20,21 12,17 4,21" fill={accentColor} />
        </svg>
      ) : null}

      {pos.active && mode === "collaborator" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex items-start gap-1"
          style={{ left: pos.x, top: pos.y }}
        >
          <svg viewBox="0 0 20 20" className="size-4 shrink-0 drop-shadow">
            <path d="M3 2l14 7-6 2-2 6L3 2z" fill={accentColor} />
          </svg>
          <span
            className="mt-2 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white shadow"
            style={{ backgroundColor: accentColor }}
          >
            {label}
          </span>
        </div>
      ) : null}
    </div>
  )
}
