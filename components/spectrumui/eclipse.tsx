"use client"

import * as React from "react"

export interface EclipseProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: "circle" | "blob" | "triangle" | "diamond" | "pentagon" | "hexagon"
  size?: number
  offsetX?: number
  offsetY?: number
  rotation?: number
  spin?: number
  roundness?: number
  wobble?: number
  lightAngle?: number
  lightOffset?: number
  corona?: number
  intensity?: number
  rim?: number
  softness?: number
  contrast?: number
  interior?: number
  streaks?: number
  ambient?: number
  speed?: number
  parallax?: number
  interactive?: boolean
  flareStrength?: number
  bloom?: number
  colors?: readonly [string, string, string]
  backgroundColor?: string
  paused?: boolean
  dpr?: number
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

/** A dark celestial or geometric occulting disc over a soft color-shifting corona of light. */
export function Eclipse({
  shape = "circle",
  size = 0.42,
  offsetX = 0.5,
  offsetY = 0.5,
  rotation = 0,
  spin = 0.08,
  roundness = 0.25,
  wobble = 0.06,
  lightAngle = 35,
  lightOffset = 0.09,
  corona = 1.15,
  intensity = 1,
  rim = 0.9,
  softness = 0.7,
  contrast = 1.15,
  interior = 0.14,
  streaks = 0.45,
  ambient = 0.24,
  speed = 0.65,
  parallax = 0.08,
  interactive = true,
  flareStrength = 0.9,
  bloom = 0.9,
  colors = ["#ffb86c", "#ff5e9c", "#6366f1"],
  backgroundColor = "#06060b",
  paused = false,
  dpr = 1.5,
  width = "100%",
  height = "100%",
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  onClick,
  ...props
}: EclipseProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const pointer = React.useRef({ x: 0.5, y: 0.5, active: false })
  const bursts = React.useRef<number[]>([])
  const clock = React.useRef(0)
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

    const traceShape = (cx: number, cy: number, r: number, rotRad: number, t: number) => {
      ctx.beginPath()
      if (shape === "circle") {
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        return
      }
      if (shape === "blob") {
        const steps = 64
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2
          const mod = 1 + wobble * Math.sin(a * 3 + t * 1.3) + wobble * 0.55 * Math.cos(a * 5 - t * 0.9)
          const x = cx + Math.cos(a + rotRad) * r * mod
          const y = cy + Math.sin(a + rotRad) * r * mod
          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.closePath()
        return
      }
      const sides = shape === "triangle" ? 3 : shape === "diamond" ? 4 : shape === "pentagon" ? 5 : 6
      const pts: Array<[number, number]> = []
      for (let i = 0; i < sides; i++) {
        const a = rotRad + (i / sides) * Math.PI * 2 - Math.PI / 2
        const scaleX = shape === "diamond" && i % 2 === 1 ? 0.78 : 1
        pts.push([cx + Math.cos(a) * r * scaleX, cy + Math.sin(a) * r])
      }
      const corner = Math.max(0, Math.min(0.42, roundness * 0.4))
      for (let i = 0; i < sides; i++) {
        const p0 = pts[(i - 1 + sides) % sides]
        const p1 = pts[i]
        const p2 = pts[(i + 1) % sides]
        const sx = p1[0] + (p0[0] - p1[0]) * corner
        const sy = p1[1] + (p0[1] - p1[1]) * corner
        const ex = p1[0] + (p2[0] - p1[0]) * corner
        const ey = p1[1] + (p2[1] - p1[1]) * corner
        if (i === 0) ctx.moveTo(sx, sy)
        else ctx.lineTo(sx, sy)
        ctx.quadraticCurveTo(p1[0], p1[1], ex, ey)
      }
      ctx.closePath()
    }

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
      clock.current = time
      ctx.clearRect(0, 0, w, h)
      if (backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor
        ctx.fillRect(0, 0, w, h)
      }

      const minDim = Math.min(w, h)
      const r = Math.max(24, minDim * size * 0.42)
      const p = pointer.current
      const px = interactive && p.active ? (p.x - 0.5) * minDim * parallax : 0
      const py = interactive && p.active ? (p.y - 0.5) * minDim * parallax : 0
      const cx = w * offsetX + px * 0.5
      const cy = h * offsetY + py * 0.5

      const angleRad = ((lightAngle + time * speed * 14) * Math.PI) / 180
      const lx = cx + Math.cos(angleRad) * r * lightOffset + px * 0.65
      const ly = cy + Math.sin(angleRad) * r * lightOffset + py * 0.65

      bursts.current = bursts.current.filter((at) => time - at < 1.8)
      const burstBoost = bursts.current.reduce((s, at) => s + Math.max(0, 1 - (time - at) / 1.8) * flareStrength, 0)

      ctx.save()
      ctx.globalCompositeOperation = "screen"

      // Ambient outer glow
      if (ambient > 0) {
        const amb = ctx.createRadialGradient(lx, ly, r * 0.4, lx, ly, Math.max(w, h) * 0.72)
        amb.addColorStop(0, colors[1])
        amb.addColorStop(0.45, colors[2])
        amb.addColorStop(1, "transparent")
        ctx.globalAlpha = Math.min(0.65, ambient * intensity * 0.85)
        ctx.fillStyle = amb
        ctx.fillRect(0, 0, w, h)
      }

      // Corona field
      const corR = r * (1.35 + corona * 0.85 + burstBoost * 0.35)
      const cor = ctx.createRadialGradient(lx, ly, r * 0.84, lx, ly, corR)
      cor.addColorStop(0, "#ffffff")
      cor.addColorStop(0.18, colors[0])
      cor.addColorStop(0.5, colors[1])
      cor.addColorStop(0.82, colors[2])
      cor.addColorStop(1, "transparent")
      ctx.globalAlpha = Math.min(1, 0.72 * intensity * contrast * (1 + burstBoost * 0.4))
      ctx.fillStyle = cor
      ctx.beginPath()
      ctx.arc(lx, ly, corR, 0, Math.PI * 2)
      ctx.fill()

      // Radial corona streaks
      if (streaks > 0) {
        const count = 24
        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2 + time * speed * 0.18
          const len = r * (1.2 + 0.55 * Math.sin(i * 3.7 + time * speed) + burstBoost * 0.45)
          const g = ctx.createLinearGradient(cx + Math.cos(a) * r * 0.9, cy + Math.sin(a) * r * 0.9, cx + Math.cos(a) * len, cy + Math.sin(a) * len)
          g.addColorStop(0, colors[i % 3])
          g.addColorStop(1, "transparent")
          ctx.globalAlpha = Math.min(0.55, streaks * 0.32 * intensity)
          ctx.strokeStyle = g
          ctx.lineWidth = Math.max(1.2, r * 0.045)
          ctx.beginPath()
          ctx.moveTo(cx + Math.cos(a) * r * 0.9, cy + Math.sin(a) * r * 0.9)
          ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len)
          ctx.stroke()
        }
      }
      ctx.restore()

      // Occulting dark body
      const rotRad = (rotation * Math.PI) / 180 + time * spin
      ctx.save()
      traceShape(cx, cy, r, rotRad, time * speed)
      ctx.fillStyle = backgroundColor === "transparent" ? "#06060b" : backgroundColor
      ctx.globalAlpha = 1 - Math.max(0, Math.min(0.75, interior * 0.5))
      ctx.fill()

      // Crisp inner crescent rim
      if (rim > 0) {
        ctx.globalCompositeOperation = "screen"
        ctx.strokeStyle = colors[0]
        ctx.lineWidth = Math.max(1.5, 2.5 + softness * 2)
        ctx.shadowColor = colors[1]
        ctx.shadowBlur = Math.max(6, bloom * 18)
        ctx.globalAlpha = Math.min(0.95, rim * 0.65 * intensity)
        ctx.stroke()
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
  }, [shape, size, offsetX, offsetY, rotation, spin, roundness, wobble, lightAngle, lightOffset, corona, intensity, rim, softness, contrast, interior, streaks, ambient, speed, parallax, interactive, flareStrength, bloom, colors.join("|"), backgroundColor, paused, dpr])

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    if (e.pointerType === "touch") return
    const r = e.currentTarget.getBoundingClientRect()
    pointer.current = { x: (e.clientX - r.left) / Math.max(1, r.width), y: (e.clientY - r.top) / Math.max(1, r.height), active: true }
    redraw.current?.()
  }
  const leave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e)
    pointer.current.active = false
    redraw.current?.()
  }
  const click = (e: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(e)
    if (interactive) {
      bursts.current.push(clock.current)
      redraw.current?.()
    }
  }

  return (
    <div
      ref={host}
      className={["velocity-eclipse", className].filter(Boolean).join(" ")}
      onPointerMove={move}
      onPointerLeave={leave}
      onClick={click}
      style={{ position: "relative", display: "block", overflow: "hidden", isolation: "isolate", minHeight: 240, width, height, touchAction: "pan-y", ...style }}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />
      <div style={{ position: "relative", zIndex: 1, display: "grid", placeItems: "center", minHeight: "inherit", pointerEvents: "none" }}>
        <div style={{ pointerEvents: "auto" }}>{children}</div>
      </div>
    </div>
  )
}
