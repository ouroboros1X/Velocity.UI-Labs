"use client"

import * as React from "react"

export type StarfieldCosmosMode =
  | "astral-shell"
  | "spiral-galaxy"
  | "ring-field"
  | "rotating-trails"
  | "spectral-drape"
  | "star-burst"

export interface StarfieldCosmosProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  mode?: StarfieldCosmosMode
  primaryColor?: string
  secondaryColor?: string
  backgroundColor?: string
  count?: number
  speed?: number
  interactive?: boolean
  paused?: boolean
  width?: number | string
  height?: number | string
}

/** 3D cosmic particle and starfield canvas supporting astral globes, spiral galaxies, ring dust, star trails, spectral drapes and star bursts. */
export function StarfieldCosmos({
  mode = "astral-shell",
  primaryColor = "#38bdf8",
  secondaryColor = "#c084fc",
  backgroundColor = "#04060d",
  count = 140,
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
}: StarfieldCosmosProps) {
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

    const n = Math.max(40, Math.min(300, Math.round(count)))
    const spherePts = Array.from({ length: n }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / n)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      return { x: Math.cos(theta) * Math.sin(phi), y: Math.cos(phi), z: Math.sin(theta) * Math.sin(phi) }
    })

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
      const cx = w * 0.5
      const cy = h * 0.5
      const yaw = (interactive && p.active ? (p.x - 0.5) * 1.4 : 0) + time * speed * 0.32
      const pitch = interactive && p.active ? (p.y - 0.5) * 0.9 : 0.25
      const t = time * speed

      if (mode === "spiral-galaxy") {
        const rxMax = Math.min(w, h) * 0.44
        for (let i = 0; i < n; i++) {
          const arm = i % 2
          const frac = i / n
          const angle = frac * 11 + arm * Math.PI - t * 0.45 + yaw * 0.3
          const rad = frac * rxMax
          const x = cx + Math.cos(angle) * rad * 1.15 + Math.sin(i) * 8
          const y = cy + Math.sin(angle) * rad * (0.48 + pitch * 0.25) + Math.cos(i) * 6
          ctx.fillStyle = i % 3 === 0 ? secondaryColor : primaryColor
          ctx.globalAlpha = 0.25 + (1 - frac) * 0.65
          ctx.beginPath()
          ctx.arc(x, y, 1 + (1 - frac) * 1.8, 0, Math.PI * 2)
          ctx.fill()
        }
      } else if (mode === "ring-field") {
        const rings = 9
        for (let r = 1; r <= rings; r++) {
          const prog = ((r / rings + t * 0.14) % 1 + 1) % 1
          const rad = prog * Math.min(w, h) * 0.48
          ctx.beginPath()
          for (let s = 0; s <= 56; s++) {
            const a = (s / 56) * Math.PI * 2
            const wobble = Math.sin(a * 5 + t * 1.5 + r) * 8 * prog
            const x = cx + Math.cos(a) * (rad + wobble)
            const y = cy + Math.sin(a) * (rad + wobble) * 0.72
            if (s === 0) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          }
          ctx.strokeStyle = r % 2 === 0 ? primaryColor : secondaryColor
          ctx.globalAlpha = (1 - prog) * 0.65
          ctx.lineWidth = 1.2
          ctx.stroke()
        }
      } else if (mode === "rotating-trails") {
        for (let i = 0; i < Math.min(72, n); i++) {
          const r = 24 + (i / 72) * Math.min(w, h) * 0.44
          const a0 = ((i * 53) % 360) * (Math.PI / 180) + t * (0.25 + (i % 4) * 0.12)
          const sweep = 0.35 + (i % 3) * 0.2
          ctx.beginPath()
          ctx.arc(cx, cy, r, a0, a0 + sweep)
          ctx.strokeStyle = i % 2 === 0 ? primaryColor : secondaryColor
          ctx.globalAlpha = 0.25 + ((i % 5) / 5) * 0.55
          ctx.lineWidth = 1.4
          ctx.stroke()
        }
      } else if (mode === "spectral-drape") {
        const cols = 18
        const rows = 10
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const u = c / (cols - 1) - 0.5
            const v = r / (rows - 1) - 0.5
            const wave = Math.sin(u * 5 + t * 1.4) * Math.cos(v * 4 - t) * 28
            const px = cx + u * w * 0.75 + v * 32
            const py = cy + v * h * 0.45 + wave
            ctx.fillStyle = (c + r) % 2 === 0 ? primaryColor : secondaryColor
            ctx.globalAlpha = 0.35 + ((wave + 28) / 56) * 0.55
            ctx.beginPath()
            ctx.arc(px, py, 2.2, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      } else if (mode === "star-burst") {
        const ox = interactive && p.active ? p.x * w : cx
        const oy = interactive && p.active ? p.y * h : cy
        for (let i = 0; i < n; i++) {
          const angle = ((i * 137.5) % 360) * (Math.PI / 180)
          const dist = ((t * 0.45 + (i % 20) * 0.05) % 1) * Math.max(w, h) * 0.65
          const x = ox + Math.cos(angle) * dist
          const y = oy + Math.sin(angle) * dist
          ctx.strokeStyle = i % 2 === 0 ? primaryColor : secondaryColor
          ctx.globalAlpha = 1 - dist / (Math.max(w, h) * 0.65)
          ctx.lineWidth = 1.5
          ctx.beginPath()
          ctx.moveTo(ox + Math.cos(angle) * Math.max(0, dist - 18), oy + Math.sin(angle) * Math.max(0, dist - 18))
          ctx.lineTo(x, y)
          ctx.stroke()
        }
      } else {
        // astral-shell: rotating 3D sphere of connected stars
        const cosY = Math.cos(yaw)
        const sinY = Math.sin(yaw)
        const cosP = Math.cos(pitch)
        const sinP = Math.sin(pitch)
        const radius = Math.min(w, h) * 0.34
        const projected = spherePts.map((pt) => {
          const x1 = pt.x * cosY - pt.z * sinY
          const z1 = pt.z * cosY + pt.x * sinY
          const y2 = pt.y * cosP - z1 * sinP
          const z2 = z1 * cosP + pt.y * sinP
          const scale = 1.5 / (2.3 - z2)
          return { sx: cx + x1 * radius * scale, sy: cy + y2 * radius * scale, z: z2 }
        })
        for (let i = 0; i < projected.length; i++) {
          const a = projected[i]
          const alpha = Math.max(0.15, (a.z + 1) * 0.42)
          ctx.fillStyle = i % 3 === 0 ? secondaryColor : primaryColor
          ctx.globalAlpha = alpha
          ctx.beginPath()
          ctx.arc(a.sx, a.sy, 1.3 + alpha * 1.6, 0, Math.PI * 2)
          ctx.fill()
          if (i % 2 === 0 && i + 1 < projected.length) {
            const b = projected[(i + 5) % projected.length]
            if (Math.hypot(a.sx - b.sx, a.sy - b.sy) < radius * 0.55) {
              ctx.beginPath()
              ctx.moveTo(a.sx, a.sy)
              ctx.lineTo(b.sx, b.sy)
              ctx.strokeStyle = primaryColor
              ctx.globalAlpha = alpha * 0.25
              ctx.lineWidth = 0.8
              ctx.stroke()
            }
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
  }, [mode, primaryColor, secondaryColor, backgroundColor, count, speed, interactive, paused])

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
