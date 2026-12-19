"use client"

import * as React from "react"

export interface DappledLightProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<DappledLightHandle>
  window?: "auto" | "on" | "off"
  windowAngle?: number
  windowSize?: number
  intensity?: number
  bloom?: number
  wind?: number
  windSpeed?: number
  clouds?: number
  breeze?: boolean
  sunColor?: string
  shadowColor?: string
  backgroundColor?: string
  grain?: number
  seed?: number
  intro?: boolean
  paused?: boolean
  dpr?: number
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

export interface DappledLightHandle {
  gust(strength?: number): void
  replay(): void
}

/** Sunlight filtered through swaying canopy leaves and optional architectural window mullions. */
export function DappledLight({
  ref,
  window: windowMode = "auto",
  windowAngle = -14,
  windowSize = 0.72,
  intensity = 1,
  bloom = 0.85,
  wind = 0.65,
  windSpeed = 1,
  clouds = 0.28,
  breeze = true,
  sunColor = "#ffe8c2",
  shadowColor = "#121614",
  backgroundColor = "#1a1f1c",
  grain = 0.04,
  seed = 7,
  intro = true,
  paused = false,
  dpr = 1.5,
  width = "100%",
  height = "100%",
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: DappledLightProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const pointer = React.useRef({ x: 0.5, y: 0.5, active: false })
  const gustAt = React.useRef<{ at: number; power: number } | null>(null)
  const introAt = React.useRef(0)
  const clock = React.useRef(0)
  const redraw = React.useRef<(() => void) | null>(null)

  React.useImperativeHandle(
    ref,
    () => ({
      gust: (strength = 1) => {
        gustAt.current = { at: clock.current, power: Math.max(0.2, strength) }
        redraw.current?.()
      },
      replay: () => {
        introAt.current = clock.current
        redraw.current?.()
      },
    }),
    [],
  )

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

    const leaves = Array.from({ length: 42 }, (_, i) => {
      const s = ((i + 1) * (seed + 13) * 9301 + 49297) % 233280
      const r1 = s / 233280
      const r2 = ((s * 7 + 19) % 233280) / 233280
      const r3 = ((s * 17 + 53) % 233280) / 233280
      return {
        x: r1,
        y: r2,
        rx: 0.045 + r3 * 0.085,
        ry: 0.018 + r2 * 0.038,
        angle: r3 * Math.PI,
        freq: 0.6 + r1 * 1.1,
        phase: r2 * Math.PI * 2,
        depth: 0.5 + r3 * 0.5,
      }
    })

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
      ctx.fillStyle = backgroundColor
      ctx.fillRect(0, 0, w, h)

      const introGain = intro && !reduced.matches ? Math.min(1, Math.max(0.05, (time - introAt.current) * 1.2)) : 1
      const gustBoost = gustAt.current ? Math.max(0, 1 - (time - gustAt.current.at) / 2.2) * gustAt.current.power : 0
      const swayStrength = wind + gustBoost * 1.1
      const ptr = pointer.current
      const cloudDim = 1 - Math.max(0, Math.min(0.65, clouds * (0.45 + 0.55 * Math.sin(time * 0.25 + seed))))

      // Warm diagonal sunbeam patch
      ctx.save()
      const rad = (windowAngle * Math.PI) / 180
      ctx.translate(w * 0.5, h * 0.5)
      ctx.rotate(rad)
      const patchW = w * (0.65 + windowSize * 0.45)
      const patchH = h * (0.72 + windowSize * 0.4)
      const sun = ctx.createRadialGradient(
        (breeze && ptr.active ? (ptr.x - 0.5) * w * 0.14 : 0),
        (breeze && ptr.active ? (ptr.y - 0.5) * h * 0.12 : 0),
        10,
        0,
        0,
        Math.max(patchW, patchH) * 0.65,
      )
      sun.addColorStop(0, sunColor)
      sun.addColorStop(0.55, sunColor)
      sun.addColorStop(1, "transparent")
      ctx.globalAlpha = Math.min(1, 0.72 * intensity * cloudDim * introGain)
      ctx.fillStyle = sun
      ctx.fillRect(-patchW * 0.7, -patchH * 0.7, patchW * 1.4, patchH * 1.4)

      if (windowMode === "on" || (windowMode === "auto" && windowSize < 0.95)) {
        ctx.globalCompositeOperation = "destination-out"
        ctx.globalAlpha = 0.62
        ctx.fillStyle = shadowColor
        const bar = Math.max(8, Math.min(28, Math.min(w, h) * 0.045))
        ctx.fillRect(-patchW * 0.7, -bar * 0.5, patchW * 1.4, bar)
        ctx.fillRect(-bar * 0.5, -patchH * 0.7, bar, patchH * 1.4)
        ctx.globalCompositeOperation = "source-over"
      }
      ctx.restore()

      // Soft canopy leaf shadows
      ctx.save()
      ctx.fillStyle = shadowColor
      ctx.filter = `blur(${Math.max(2, Math.min(16, Math.min(w, h) * 0.018))}px)`
      for (const leaf of leaves) {
        const t = time * windSpeed * (0.7 + leaf.freq * 0.5) + leaf.phase
        const pShiftX = breeze && ptr.active ? (ptr.x - 0.5) * 0.09 * leaf.depth : 0
        const pShiftY = breeze && ptr.active ? (ptr.y - 0.5) * 0.07 * leaf.depth : 0
        const lx = (leaf.x + Math.sin(t) * 0.045 * swayStrength + pShiftX) * w
        const ly = (leaf.y + Math.cos(t * 0.85) * 0.03 * swayStrength + pShiftY) * h
        ctx.save()
        ctx.translate(lx, ly)
        ctx.rotate(leaf.angle + Math.sin(t * 1.2) * 0.28 * swayStrength)
        ctx.globalAlpha = Math.min(0.82, 0.35 + 0.35 * leaf.depth)
        ctx.beginPath()
        ctx.ellipse(0, 0, leaf.rx * w, leaf.ry * h, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
      ctx.restore()

      // Atmospheric bloom highlight
      if (bloom > 0) {
        ctx.save()
        ctx.globalCompositeOperation = "screen"
        const g = ctx.createRadialGradient(w * 0.48, h * 0.38, 0, w * 0.48, h * 0.38, Math.max(w, h) * 0.6)
        g.addColorStop(0, sunColor)
        g.addColorStop(1, "transparent")
        ctx.globalAlpha = Math.min(0.32, bloom * 0.2 * intensity * cloudDim * introGain)
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
        ctx.restore()
      }

      if (grain > 0) {
        let s = seed + Math.floor(time * 10) + 1
        ctx.fillStyle = "#fff"
        ctx.globalAlpha = Math.min(0.08, grain * 0.12)
        for (let i = 0; i < Math.min(800, Math.floor(w * h * 0.0002)); i++) {
          s = (s * 16807) % 2147483647
          const gx = (s / 2147483647) * w
          s = (s * 16807) % 2147483647
          ctx.fillRect(gx, (s / 2147483647) * h, 1, 1)
        }
        ctx.globalAlpha = 1
      }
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
  }, [windowMode, windowAngle, windowSize, intensity, bloom, wind, windSpeed, clouds, breeze, sunColor, shadowColor, backgroundColor, grain, seed, intro, paused, dpr])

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
      className={["velocity-dappled-light", className].filter(Boolean).join(" ")}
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
