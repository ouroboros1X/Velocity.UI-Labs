"use client"

import * as React from "react"

export type WarpTunnelMode =
  | "lightspeed"
  | "perspective-grid"
  | "vortex"
  | "canyon"
  | "neural-tunnel"
  | "glitter"

export interface WarpTunnelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  mode?: WarpTunnelMode
  primaryColor?: string
  secondaryColor?: string
  backgroundColor?: string
  density?: number
  speed?: number
  interactive?: boolean
  paused?: boolean
  width?: number | string
  height?: number | string
}

/** Pointer-steerable 3D perspective warp tunnel, receding grid, vortex, canyon terrain and neural corridor. */
export function WarpTunnel({
  mode = "lightspeed",
  primaryColor = "#38bdf8",
  secondaryColor = "#a855f7",
  backgroundColor = "#04060c",
  density = 90,
  speed = 1,
  interactive = true,
  paused = false,
  width = "100%",
  height = "100%",
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: WarpTunnelProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const ptr = React.useRef({ x: 0.5, y: 0.5, active: false })

  React.useEffect(() => {
    const el = host.current
    const cv = canvas.current
    if (!el || !cv) return
    const ctx = cv.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let visible = true
    let time = 0
    let last = 0
    let w = 1
    let h = 1

    const starCount = Math.max(30, Math.min(240, Math.round(density)))
    const seeds = Array.from({ length: starCount }, (_, i) => ({
      angle: ((i * 137.5) % 360) * (Math.PI / 180),
      rad: 0.12 + ((i * 29) % 88) * 0.01,
      z: ((i * 47) % 100) * 0.01,
    }))

    const resize = () => {
      const r = el.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = Math.max(1, r.width)
      h = Math.max(1, r.height)
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!frame) draw()
    }

    const draw = () => {
      ctx.fillStyle = backgroundColor
      ctx.fillRect(0, 0, w, h)
      const p = ptr.current
      const vx = w * (0.5 + (interactive && p.active ? (p.x - 0.5) * 0.24 : Math.sin(time * 0.4) * 0.05))
      const vy = h * (mode === "perspective-grid" || mode === "canyon" ? 0.36 : 0.5) + (interactive && p.active ? (p.y - 0.5) * h * 0.16 : 0)
      const t = time * speed

      if (mode === "perspective-grid" || mode === "canyon") {
        const horizon = vy
        const lines = 16
        ctx.strokeStyle = primaryColor
        ctx.lineWidth = 1
        // Radiating floor lines
        for (let i = -lines; i <= lines; i++) {
          const u = i / lines
          ctx.beginPath()
          ctx.moveTo(vx + u * 24, horizon)
          ctx.lineTo(vx + u * w * 1.4, h)
          ctx.globalAlpha = 0.2 + (1 - Math.abs(u)) * 0.25
          ctx.stroke()
        }
        // Advancing horizontal depth slices
        const slices = 14
        for (let s = 0; s < slices; s++) {
          const z = ((s / slices + t * 0.35) % 1 + 1) % 1
          const depth = Math.pow(z, 2.2)
          const y = horizon + depth * (h - horizon)
          ctx.beginPath()
          if (mode === "canyon") {
            for (let k = 0; k <= 36; k++) {
              const kx = (k / 36) * w
              const ridge = (Math.abs(k - 18) / 18) * 52 * depth
              const jitter = Math.sin(k * 0.9 + s * 1.4) * 10 * depth
              const ky = y - ridge + jitter
              if (k === 0) ctx.moveTo(kx, ky)
              else ctx.lineTo(kx, ky)
            }
            ctx.strokeStyle = s % 2 === 0 ? primaryColor : secondaryColor
          } else {
            ctx.moveTo(0, y)
            ctx.lineTo(w, y)
            ctx.strokeStyle = primaryColor
          }
          ctx.globalAlpha = 0.12 + depth * 0.65
          ctx.stroke()
        }
      } else if (mode === "neural-tunnel") {
        const rings = 14
        for (let r = 0; r < rings; r++) {
          const z = ((r / rings - t * 0.25) % 1 + 1) % 1
          const scale = 0.08 + Math.pow(1 - z, 1.9) * Math.max(w, h) * 0.56
          const twist = t * 0.5 + r * 0.28
          ctx.beginPath()
          const sides = 10
          for (let s = 0; s <= sides; s++) {
            const a = (s / sides) * Math.PI * 2 + twist
            const rx = vx + Math.cos(a) * scale * 1.15
            const ry = vy + Math.sin(a) * scale * 0.78
            if (s === 0) ctx.moveTo(rx, ry)
            else ctx.lineTo(rx, ry)
          }
          ctx.strokeStyle = r % 2 === 0 ? primaryColor : secondaryColor
          ctx.globalAlpha = (1 - z) * 0.55
          ctx.lineWidth = 1.2
          ctx.stroke()
        }
      } else {
        // lightspeed, vortex, or glitter
        const isVortex = mode === "vortex"
        const isGlitter = mode === "glitter"
        for (let i = 0; i < seeds.length; i++) {
          const s = seeds[i]
          const z = ((s.z - t * 0.48) % 1 + 1) % 1
          const inv = 1 / Math.max(0.06, z)
          const spin = s.angle + (isVortex ? (1 - z) * 2.8 + t * 0.8 : 0)
          const x = vx + Math.cos(spin) * s.rad * Math.min(w, h) * 0.26 * inv
          const y = vy + Math.sin(spin) * s.rad * Math.min(w, h) * 0.26 * inv
          const prevZ = Math.min(1, z + 0.06)
          const px0 = vx + Math.cos(spin - (isVortex ? 0.14 : 0)) * s.rad * Math.min(w, h) * 0.26 / prevZ
          const py0 = vy + Math.sin(spin - (isVortex ? 0.14 : 0)) * s.rad * Math.min(w, h) * 0.26 / prevZ

          ctx.strokeStyle = i % 3 === 0 ? secondaryColor : primaryColor
          ctx.fillStyle = ctx.strokeStyle
          ctx.globalAlpha = Math.min(0.95, (1 - z) * (isGlitter ? 0.85 + Math.sin(t * 9 + i) * 0.35 : 0.9))

          if (isGlitter) {
            const rad = 1 + (1 - z) * 2.4
            ctx.beginPath()
            ctx.arc(x, y, rad, 0, Math.PI * 2)
            ctx.fill()
          } else {
            ctx.lineWidth = 1 + (1 - z) * 1.8
            ctx.beginPath()
            ctx.moveTo(px0, py0)
            ctx.lineTo(x, y)
            ctx.stroke()
          }
        }
      }
      ctx.globalAlpha = 1
    }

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
      ro.disconnect()
      io.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [mode, primaryColor, secondaryColor, backgroundColor, density, speed, interactive, paused])

  return (
    <div
      ref={host}
      onPointerMove={(e) => {
        onPointerMove?.(e)
        if (!interactive || e.pointerType === "touch") return
        const r = e.currentTarget.getBoundingClientRect()
        ptr.current = {
          x: (e.clientX - r.left) / Math.max(1, r.width),
          y: (e.clientY - r.top) / Math.max(1, r.height),
          active: true,
        }
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        ptr.current.active = false
      }}
      className={["relative block overflow-hidden isolation-isolate min-h-60", className].filter(Boolean).join(" ")}
      style={{ width, height, ...style }}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 block h-full w-full" />
      <div className="relative z-10 grid min-h-[inherit] place-items-center pointer-events-none">
        <div className="pointer-events-auto">{children}</div>
      </div>
    </div>
  )
}
