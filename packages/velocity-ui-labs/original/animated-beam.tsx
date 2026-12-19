"use client"

import * as React from "react"

export interface AnimatedBeamProps {
  containerRef: React.RefObject<HTMLElement | null>
  fromRef: React.RefObject<HTMLElement | null>
  toRef: React.RefObject<HTMLElement | null>
  curvature?: number
  reverse?: boolean
  duration?: number
  delay?: number
  pathColor?: string
  gradientStartColor?: string
  gradientStopColor?: string
  pathWidth?: number
  className?: string
}

/** Animated curved SVG connector beam pulsing energy between two arbitrary DOM node refs. */
export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 2.6,
  delay = 0,
  pathColor = "rgba(120, 120, 140, 0.25)",
  gradientStartColor = "#38bdf8",
  gradientStopColor = "#a855f7",
  pathWidth = 2,
  className,
}: AnimatedBeamProps) {
  const id = React.useId().replace(/:/g, "")
  const [geom, setGeom] = React.useState({ width: 0, height: 0, d: "" })

  const update = React.useCallback(() => {
    const c = containerRef.current
    const from = fromRef.current
    const to = toRef.current
    if (!c || !from || !to) return
    const cr = c.getBoundingClientRect()
    const fr = from.getBoundingClientRect()
    const tr = to.getBoundingClientRect()

    const x1 = fr.left - cr.left + fr.width / 2
    const y1 = fr.top - cr.top + fr.height / 2
    const x2 = tr.left - cr.left + tr.width / 2
    const y2 = tr.top - cr.top + tr.height / 2
    const cx = (x1 + x2) / 2
    const cy = (y1 + y2) / 2 - curvature
    setGeom({
      width: cr.width,
      height: cr.height,
      d: `M ${x1},${y1} Q ${cx},${cy} ${x2},${y2}`,
    })
  }, [containerRef, fromRef, toRef, curvature])

  React.useEffect(() => {
    update()
    const c = containerRef.current
    if (!c) return
    const ro = new ResizeObserver(update)
    ro.observe(c)
    if (fromRef.current) ro.observe(fromRef.current)
    if (toRef.current) ro.observe(toRef.current)
    window.addEventListener("resize", update)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", update)
    }
  }, [update, containerRef, fromRef, toRef])

  if (!geom.d) return null

  return (
    <svg
      fill="none"
      width={geom.width}
      height={geom.height}
      viewBox={`0 0 ${geom.width} ${geom.height}`}
      aria-hidden="true"
      className={["pointer-events-none absolute left-0 top-0", className].filter(Boolean).join(" ")}
    >
      <defs>
        <linearGradient id={`beam-grad-${id}`} gradientUnits="userSpaceOnUse" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={gradientStartColor} stopOpacity="0" />
          <stop offset="35%" stopColor={gradientStartColor} />
          <stop offset="70%" stopColor={gradientStopColor} />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={geom.d} stroke={pathColor} strokeWidth={pathWidth} strokeLinecap="round" />
      <path
        d={geom.d}
        stroke={`url(#beam-grad-${id})`}
        strokeWidth={pathWidth + 0.5}
        strokeLinecap="round"
        strokeDasharray="48 220"
        style={{
          animation: `vui-beam-flow ${duration}s linear ${delay}s infinite ${reverse ? "reverse" : "normal"}`,
        }}
      />
      <style>{`
        @keyframes vui-beam-flow { from { stroke-dashoffset: 268; } to { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { path { animation: none !important; } }
      `}</style>
    </svg>
  )
}
