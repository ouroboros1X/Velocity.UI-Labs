"use client"

import * as React from "react"

export interface RadarSweepBlip {
  x: number // normalized -1..1
  y: number // normalized -1..1
  label?: string
}

export interface RadarSweepProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: string
  backgroundColor?: string
  rings?: number
  speed?: number
  sweepAngle?: number
  blips?: readonly RadarSweepBlip[]
  interactive?: boolean
  paused?: boolean
  dpr?: number
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

/** Animated radar sweep backdrop with concentric range rings, phosphor decay and interactive target pings. */
export function RadarSweep({
  color = "#22c55e",
  backgroundColor = "#040b07",
  rings = 4,
  speed = 0.85,
  sweepAngle = 56,
  blips = [
    { x: 0.38, y: -0.28 },
    { x: -0.45, y: 0.22 },
    { x: 0.14, y: 0.56 },
  ],
  interactive = true,
  paused = false,
  dpr = 1.5,
  width = "100%",
  height = "100%",
  className,
  style,
  children,
  onClick,
  ...props
}: RadarSweepProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const extraBlips = React.useRef<RadarSweepBlip[]>([])
  const redraw = React.useRef<(() => void) | null>(null)

  React.useEffect(() => {
    const el = host.current
    const c = canvas.current
    const ctx = c?.getContext("2d")
    if (!el || !c || !ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let w = 1
    let h = 1
    let time = 0
    let last = 0
    let frame = 0
    let visible = true

    const resize = () => {
      const r = el.getBoundingClientRect()
      w = Math.max(1, r.width)
      h = Math.max(1, r.height)
      const ratio = Math.min(Math.max(1, dpr), window.devicePixelRatio || 1)
      c.width = Math.round(w * ratio)
      c.height = Math.round(h * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      if (backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor
        ctx.fillRect(0, 0, w, h)
      }

      const cx = w / 2
      const cy = h / 2
      const radius = Math.min(w, h) * 0.44
      const ringCount = Math.max(1, Math.min(8, Math.round(rings)))

      // Grid rings & crosshairs
      ctx.save()
      ctx.strokeStyle = color
      ctx.lineWidth = 1
      for (let i = 1; i <= ringCount; i++) {
        ctx.globalAlpha = i === ringCount ? 0.34 : 0.16
        ctx.beginPath()
        ctx.arc(cx, cy, (radius * i) / ringCount, 0, Math.PI * 2)
        ctx.stroke()
      }
      ctx.globalAlpha = 0.15
      ctx.beginPath()
      ctx.moveTo(cx - radius, cy)
      ctx.lineTo(cx + radius, cy)
      ctx.moveTo(cx, cy - radius)
      ctx.lineTo(cx, cy + radius)
      ctx.stroke()

      // Sweeping phosphor wedge
      const head = (time * speed * 1.4) % (Math.PI * 2)
      const arc = (Math.max(12, Math.min(140, sweepAngle)) * Math.PI) / 180
      const steps = 18
      for (let s = 0; s < steps; s++) {
        const a0 = head - (arc * (s + 1)) / steps
        const a1 = head - (arc * s) / steps
        const falloff = Math.pow(1 - s / steps, 1.8)
        ctx.fillStyle = color
        ctx.globalAlpha = 0.24 * falloff
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.arc(cx, cy, radius, a0, a1)
        ctx.closePath()
        ctx.fill()
      }

      // Sweep leading needle
      ctx.globalAlpha = 0.85
      ctx.lineWidth = 1.8
      ctx.shadowColor = color
      ctx.shadowBlur = 10
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.cos(head) * radius, cy + Math.sin(head) * radius)
      ctx.stroke()
      ctx.shadowBlur = 0

      // Phosphor blips
      const allBlips = [...blips, ...extraBlips.current]
      for (const b of allBlips) {
        const bx = cx + b.x * radius
        const by = cy + b.y * radius
        const bAngle = ((Math.atan2(by - cy, bx - cx) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)
        const diff = ((head - bAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2)
        const glow = diff < Math.PI * 1.5 ? Math.max(0.18, 1 - diff / (Math.PI * 1.5)) : 0.18
        ctx.fillStyle = color
        ctx.globalAlpha = glow
        ctx.beginPath()
        ctx.arc(bx, by, 3.5 + glow * 2, 0, Math.PI * 2)
        ctx.fill()
        if (glow > 0.65) {
          ctx.globalAlpha = (glow - 0.65) * 1.4
          ctx.beginPath()
          ctx.arc(bx, by, 8 + (1 - glow) * 16, 0, Math.PI * 2)
          ctx.stroke()
        }
      }
      ctx.restore()
    }

    redraw.current = draw
    const tick = (now: number) => {
      if (last) time += Math.min(48, now - last) * 0.001
      last = now
      draw()
      frame = visible && !paused && !reduced.matches ? requestAnimationFrame(tick) : 0
    }
    const ro = new ResizeObserver(resize)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !paused && !reduced.matches && !frame) frame = requestAnimationFrame(tick)
      else if (!visible && frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    ro.observe(el)
    io.observe(el)
    resize()
    if (!paused && !reduced.matches) frame = requestAnimationFrame(tick)
    return () => {
      redraw.current = null
      ro.disconnect()
      io.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [color, backgroundColor, rings, speed, sweepAngle, blips, paused, dpr])

  const click = (e: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(e)
    if (!interactive) return
    const r = e.currentTarget.getBoundingClientRect()
    const radius = Math.min(r.width, r.height) * 0.44
    const nx = (e.clientX - (r.left + r.width / 2)) / Math.max(1, radius)
    const ny = (e.clientY - (r.top + r.height / 2)) / Math.max(1, radius)
    if (Math.hypot(nx, ny) <= 1) {
      extraBlips.current = [...extraBlips.current.slice(-7), { x: nx, y: ny }]
      redraw.current?.()
    }
  }

  return (
    <div
      ref={host}
      onClick={click}
      className={["velocity-radar-sweep", className].filter(Boolean).join(" ")}
      style={{ position: "relative", display: "block", overflow: "hidden", isolation: "isolate", minHeight: 240, width, height, ...style }}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      <div style={{ position: "relative", zIndex: 1, display: "grid", placeItems: "center", minHeight: "inherit", pointerEvents: "none" }}>
        <div style={{ pointerEvents: "auto" }}>{children}</div>
      </div>
    </div>
  )
}
