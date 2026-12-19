"use client"

import * as React from "react"

export interface LightDropletsProps extends React.HTMLAttributes<HTMLDivElement> {
  colors?: readonly [string, string, string]
  backgroundColor?: string
  count?: number
  speed?: number
  depth?: number
  chroma?: number
  grain?: number
  rotation?: number
  twist?: number
  enableRotation?: boolean
  rotationSpeed?: number
  cursorInteraction?: boolean
  lampRadius?: number
  lampStrength?: number
  opacity?: number
  paused?: boolean
  quality?: "low" | "medium" | "high"
  maxFPS?: number
  dpr?: number
  pauseWhenOffscreen?: boolean
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

/** Multi-depth luminous light streaks falling like rain with optional chroma and cursor lamp illumination. */
export function LightDroplets({
  colors = ["#38bdf8", "#a855f7", "#fde047"],
  backgroundColor = "#060810",
  count = 64,
  speed = 1,
  depth = 1,
  chroma = 0.65,
  grain = 0.03,
  rotation = 12,
  twist = 0.25,
  enableRotation = false,
  rotationSpeed = 0.2,
  cursorInteraction = true,
  lampRadius = 0.28,
  lampStrength = 1,
  opacity = 1,
  paused = false,
  quality = "medium",
  maxFPS = 60,
  dpr = 1.5,
  pauseWhenOffscreen = true,
  width = "100%",
  height = "100%",
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: LightDropletsProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const pointer = React.useRef({ x: 0.5, y: 0.5, active: false })
  const redraw = React.useRef<(() => void) | null>(null)

  React.useEffect(() => {
    const el = host.current
    const c = canvas.current
    const ctx = c?.getContext("2d")
    if (!el || !c || !ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const qMult = quality === "low" ? 0.6 : quality === "high" ? 1.4 : 1
    const total = Math.max(12, Math.min(180, Math.round(count * qMult)))
    const drops = Array.from({ length: total }, (_, i) => {
      const z = 0.25 + (((i * 61) % 100) / 100) * 0.75 * Math.max(0.2, depth)
      return {
        x: ((i * 73) % 1000) / 1000,
        y: ((i * 197) % 1000) / 1000,
        z,
        len: 0.08 + z * 0.16,
        spd: 0.35 + z * 0.85,
        colorIndex: i % 3,
      }
    })

    let w = 1
    let h = 1
    let time = 0
    let last = 0
    let lastDraw = 0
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

      const ptr = pointer.current
      const radPx = Math.max(40, Math.min(w, h) * lampRadius)
      const rotDeg = rotation + (enableRotation ? time * rotationSpeed * 30 : 0)
      const rotRad = (rotDeg * Math.PI) / 180

      ctx.save()
      ctx.globalCompositeOperation = "screen"
      if (cursorInteraction && ptr.active && lampStrength > 0) {
        const lamp = ctx.createRadialGradient(ptr.x * w, ptr.y * h, 0, ptr.x * w, ptr.y * h, radPx)
        lamp.addColorStop(0, colors[0])
        lamp.addColorStop(0.5, colors[1])
        lamp.addColorStop(1, "transparent")
        ctx.globalAlpha = Math.min(0.28, 0.16 * lampStrength * opacity)
        ctx.fillStyle = lamp
        ctx.fillRect(0, 0, w, h)
      }

      for (let i = 0; i < drops.length; i++) {
        const d = drops[i]
        const fall = (d.y + time * speed * d.spd * 0.45) % 1.25 - 0.12
        const px = d.x * w + Math.sin(time * 0.6 + i) * twist * 18 * d.z
        const py = fall * h
        const ang = rotRad + Math.sin(i * 1.3 + time * 0.4) * twist * 0.18
        const dx = Math.sin(ang)
        const dy = Math.cos(ang)
        const lenPx = d.len * h
        const distLamp = cursorInteraction && ptr.active ? Math.hypot(px - ptr.x * w, py - ptr.y * h) : radPx * 2
        const boost = cursorInteraction && ptr.active ? Math.max(0, 1 - distLamp / radPx) * lampStrength : 0
        const baseAlpha = Math.min(1, opacity * (0.2 + d.z * 0.48 + boost * 0.55))
        const col = colors[d.colorIndex]

        if (chroma > 0.1) {
          ctx.strokeStyle = colors[(d.colorIndex + 1) % 3]
          ctx.lineWidth = Math.max(1, d.z * 1.8)
          ctx.globalAlpha = baseAlpha * 0.45 * chroma
          ctx.beginPath()
          ctx.moveTo(px + chroma * 2.5, py)
          ctx.lineTo(px + chroma * 2.5 - dx * lenPx, py - dy * lenPx)
          ctx.stroke()
        }

        const g = ctx.createLinearGradient(px, py, px - dx * lenPx, py - dy * lenPx)
        g.addColorStop(0, "#ffffff")
        g.addColorStop(0.25, col)
        g.addColorStop(1, "transparent")
        ctx.strokeStyle = g
        ctx.lineWidth = Math.max(1.2, d.z * 2.4 + boost * 1.4)
        ctx.lineCap = "round"
        ctx.globalAlpha = baseAlpha
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(px - dx * lenPx, py - dy * lenPx)
        ctx.stroke()
      }
      ctx.restore()

      if (grain > 0) {
        let s = Math.floor(time * 18) + 3
        ctx.fillStyle = "#fff"
        ctx.globalAlpha = Math.min(0.08, grain * 0.12)
        for (let i = 0; i < Math.min(600, Math.floor(w * h * 0.00018)); i++) {
          s = (s * 16807) % 2147483647
          const gx = (s / 2147483647) * w
          s = (s * 16807) % 2147483647
          ctx.fillRect(gx, (s / 2147483647) * h, 1, 1)
        }
        ctx.globalAlpha = 1
      }
    }

    redraw.current = draw
    const minInterval = 1000 / Math.max(15, Math.min(120, maxFPS))
    const tick = (now: number) => {
      if (now - lastDraw >= minInterval) {
        if (last) time += Math.min(48, now - last) * 0.001
        last = now
        lastDraw = now
        draw()
      }
      frame = (!pauseWhenOffscreen || visible) && !paused && !reduced.matches ? requestAnimationFrame(tick) : 0
    }
    const ro = new ResizeObserver(resize)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if ((!pauseWhenOffscreen || visible) && !paused && !reduced.matches && !frame) frame = requestAnimationFrame(tick)
      else if (pauseWhenOffscreen && !visible && frame) {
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
  }, [colors.join("|"), backgroundColor, count, speed, depth, chroma, grain, rotation, twist, enableRotation, rotationSpeed, cursorInteraction, lampRadius, lampStrength, opacity, paused, quality, maxFPS, dpr, pauseWhenOffscreen])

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

  return (
    <div
      ref={host}
      className={["velocity-light-droplets", className].filter(Boolean).join(" ")}
      onPointerMove={move}
      onPointerLeave={leave}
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
