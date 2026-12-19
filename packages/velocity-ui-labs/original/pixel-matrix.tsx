"use client"

import * as React from "react"

export type PixelMatrixMode =
  | "circuit"
  | "halftone-vortex"
  | "hex-vault"
  | "dither-wave"
  | "voxel-arc"
  | "mosaic"
  | "glue-dots"

export interface PixelMatrixProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  mode?: PixelMatrixMode
  primaryColor?: string
  accentColor?: string
  backgroundColor?: string
  cellSize?: number
  speed?: number
  interactive?: boolean
  paused?: boolean
  width?: number | string
  height?: number | string
}

const bayer4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
]

/** High-DPI canvas matrix engine covering dot circuits, halftone vortex, hex vault, Bayer dither, voxel horizons, mosaic and gooey dots. */
export function PixelMatrix({
  mode = "circuit",
  primaryColor = "#38bdf8",
  accentColor = "#a855f7",
  backgroundColor = "#06080f",
  cellSize = 18,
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
}: PixelMatrixProps) {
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
      const step = Math.max(10, Math.min(34, cellSize))
      const t = time * speed
      const p = ptr.current
      const px = (interactive && p.active ? p.x : 0.5 + Math.cos(t * 0.45) * 0.18) * w
      const py = (interactive && p.active ? p.y : 0.5 + Math.sin(t * 0.38) * 0.14) * h
      const cols = Math.ceil(w / step) + 1
      const rows = Math.ceil(h / step) + 1

      if (mode === "hex-vault") {
        const dx = step * 1.15
        const dy = step * 0.98
        for (let r = -1; r <= rows + 1; r++) {
          for (let c = -1; c <= cols + 1; c++) {
            const cx = c * dx + (r % 2 === 0 ? 0 : dx * 0.5)
            const cy = r * dy
            const dist = Math.hypot(cx - px, cy - py)
            const lit = Math.max(0, 1 - dist / (Math.min(w, h) * 0.42))
            const rad = step * (0.44 + lit * 0.06)
            ctx.beginPath()
            for (let k = 0; k < 6; k++) {
              const a = (Math.PI / 3) * k + Math.PI / 6
              const vx = cx + Math.cos(a) * rad
              const vy = cy + Math.sin(a) * rad
              if (k === 0) ctx.moveTo(vx, vy)
              else ctx.lineTo(vx, vy)
            }
            ctx.closePath()
            ctx.strokeStyle = lit > 0.35 ? primaryColor : accentColor
            ctx.globalAlpha = 0.09 + lit * 0.58
            ctx.lineWidth = 1 + lit * 0.9
            ctx.stroke()
          }
        }
      } else if (mode === "halftone-vortex") {
        const cx = w * 0.5
        const cy = h * 0.5
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = c * step + step * 0.5
            const y = r * step + step * 0.5
            const angle = Math.atan2(y - cy, x - cx)
            const radDist = Math.hypot(x - cx, y - cy)
            const spiral = Math.sin(angle * 4 - radDist * 0.045 + t * 2.4) * 0.5 + 0.5
            const near = Math.max(0, 1 - Math.hypot(x - px, y - py) / 140)
            const dotR = (step * 0.36) * (0.18 + spiral * 0.65 + near * 0.25)
            ctx.beginPath()
            ctx.arc(x, y, dotR, 0, Math.PI * 2)
            ctx.fillStyle = spiral > 0.62 ? primaryColor : accentColor
            ctx.globalAlpha = 0.14 + spiral * 0.72
            ctx.fill()
          }
        }
      } else if (mode === "dither-wave") {
        const ds = Math.max(6, Math.round(step * 0.45))
        const dc = Math.ceil(w / ds)
        const dr = Math.ceil(h / ds)
        for (let r = 0; r < dr; r++) {
          for (let c = 0; c < dc; c++) {
            const x = c * ds
            const y = r * ds
            const wave =
              Math.sin(c * 0.14 + t * 1.4) * 0.35 +
              Math.cos(r * 0.16 - t * 1.1) * 0.35 +
              Math.max(0, 1 - Math.hypot(x - px, y - py) / 150) * 0.45 +
              0.3
            const thresh = bayer4[r % 4][c % 4] / 16
            if (wave > thresh) {
              ctx.fillStyle = wave > 0.85 ? primaryColor : accentColor
              ctx.globalAlpha = 0.42
              ctx.fillRect(x, y, ds - 1, ds - 1)
            }
          }
        }
      } else if (mode === "voxel-arc") {
        for (let r = 0; r < rows; r++) {
          const depth = r / rows
          for (let c = 0; c < cols; c++) {
            const x = c * step + step * 0.5
            const arc = Math.sin((c / cols) * Math.PI) * 28
            const wave = Math.sin(c * 0.35 + t * 1.8 - r * 0.45) * 14
            const y = h * 0.42 + depth * h * 0.55 - arc + wave
            const sz = (step * 0.45) * (0.45 + depth * 0.7)
            ctx.fillStyle = r % 2 === 0 ? primaryColor : accentColor
            ctx.globalAlpha = 0.14 + depth * 0.65
            ctx.fillRect(x - sz * 0.5, y - sz * 0.5, sz, sz)
          }
        }
      } else if (mode === "mosaic") {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = c * step
            const y = r * step
            const v = Math.sin(c * 0.38 + t * 1.5) * Math.cos(r * 0.34 - t * 1.2)
            const near = Math.max(0, 1 - Math.hypot(x - px, y - py) / 130)
            ctx.fillStyle = v > 0 ? primaryColor : accentColor
            ctx.globalAlpha = 0.08 + Math.abs(v) * 0.38 + near * 0.42
            ctx.fillRect(x + 1.5, y + 1.5, step - 3, step - 3)
          }
        }
      } else if (mode === "glue-dots") {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const bx = c * step + step * 0.5
            const by = r * step + step * 0.5
            const dx = px - bx
            const dy = py - by
            const dist = Math.hypot(dx, dy)
            const pull = Math.max(0, 1 - dist / 140)
            const x = bx + (dx / Math.max(1, dist)) * pull * 10
            const y = by + (dy / Math.max(1, dist)) * pull * 10
            ctx.beginPath()
            ctx.arc(x, y, step * (0.2 + pull * 0.22), 0, Math.PI * 2)
            ctx.fillStyle = pull > 0.3 ? primaryColor : accentColor
            ctx.globalAlpha = 0.2 + pull * 0.68
            ctx.fill()
          }
        }
      } else {
        // circuit mode: dot matrix + cursor ripple + live coordinates + crosshair rays
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = c * step + step * 0.5
            const y = r * step + step * 0.5
            const dist = Math.hypot(x - px, y - py)
            const ripple = Math.sin(dist * 0.045 - t * 4) * 0.5 + 0.5
            const near = Math.max(0, 1 - dist / 150)
            ctx.fillStyle = near > 0.35 ? primaryColor : accentColor
            ctx.globalAlpha = 0.12 + near * 0.65 + ripple * 0.12
            const s = 2 + near * 2.5
            ctx.fillRect(x - s * 0.5, y - s * 0.5, s, s)
          }
        }
        // crosshair rays + target reticles
        ctx.globalAlpha = 0.28
        ctx.strokeStyle = primaryColor
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(px, 0)
        ctx.lineTo(px, h)
        ctx.moveTo(0, py)
        ctx.lineTo(w, py)
        ctx.stroke()

        ctx.strokeRect(px - step, py - step, step * 2, step * 2)
        ctx.globalAlpha = 0.72
        ctx.fillStyle = primaryColor
        ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace"
        ctx.fillText(`X:${Math.round(px)} Y:${Math.round(py)}`, Math.min(w - 92, px + 10), Math.max(14, py - 10))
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
  }, [mode, primaryColor, accentColor, backgroundColor, cellSize, speed, interactive, paused])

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
