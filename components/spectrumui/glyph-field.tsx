"use client"

import * as React from "react"

export type GlyphFieldMode = "tiles" | "waves" | "ember" | "orb" | "tide" | "liquid"

export interface GlyphFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  mode?: GlyphFieldMode
  charset?: string
  primaryColor?: string
  highlightColor?: string
  backgroundColor?: string
  cellSize?: number
  speed?: number
  interactive?: boolean
  paused?: boolean
  width?: number | string
  height?: number | string
}

const ASCII_RAMP = " .:-=+*#%@"

/** Interactive ASCII glyph canvas supporting glassy glyph tiles, waves, rising ember fire, shaded 3D orb, shore tide and liquid slosh. */
export function GlyphField({
  mode = "orb",
  charset = " .,:;+*?%#@",
  primaryColor = "#38bdf8",
  highlightColor = "#f8fafc",
  backgroundColor = "#06080e",
  cellSize = 13,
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
}: GlyphFieldProps) {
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

    const ramp = charset.length > 2 ? charset : ASCII_RAMP
    const glyphAt = (v: number) => {
      const clamped = Math.max(0, Math.min(0.999, v))
      return ramp[Math.floor(clamped * ramp.length)]
    }

    const draw = () => {
      ctx.fillStyle = backgroundColor
      ctx.fillRect(0, 0, w, h)
      const step = Math.max(10, Math.min(24, cellSize))
      const cols = Math.max(1, Math.floor(w / step))
      const rows = Math.max(1, Math.floor(h / step))
      const t = time * speed
      const p = ptr.current
      ctx.font = `600 ${step - 2}px ui-monospace, SFMono-Regular, Menlo, monospace`
      ctx.textBaseline = "top"

      for (let r = 0; r < rows; r++) {
        const ny = (r + 0.5) / rows
        for (let c = 0; c < cols; c++) {
          const nx = (c + 0.5) / cols
          const x = c * step
          const y = r * step
          const distPtr = Math.hypot(nx - p.x, ny - p.y)
          const boost = interactive && p.active ? Math.max(0, 1 - distPtr * 4) : 0

          let lum = 0
          if (mode === "orb") {
            const aspect = w / Math.max(1, h)
            const sx = (nx - 0.5) * 2 * Math.max(1, aspect * 0.72)
            const sy = (ny - 0.5) * 2
            const r2 = sx * sx + sy * sy
            if (r2 < 0.72) {
              const sz = Math.sqrt(0.72 - r2)
              const lx = Math.cos(t * 0.8 + (interactive && p.active ? (p.x - 0.5) * 2 : 0))
              const ly = -0.35 + (interactive && p.active ? (p.y - 0.5) * 1.1 : 0)
              const diffuse = Math.max(0.08, sx * lx + sy * ly + sz * 0.85)
              const bands = Math.sin((sy * 9 + sx * 3 - t * 1.5)) * 0.14
              lum = Math.min(1, diffuse * 0.82 + bands + boost * 0.25)
            }
          } else if (mode === "ember") {
            const heat = Math.pow(ny, 1.5)
            const flicker = Math.sin(nx * 14 + t * 4.5 + Math.cos(ny * 8 - t * 3)) * 0.28 + 0.28
            lum = Math.max(0, Math.min(1, heat * 0.9 + flicker * 0.5 - (1 - ny) * 0.35 + boost * 0.35))
          } else if (mode === "tide") {
            const shore = 0.52 + Math.sin(nx * 5 + t * 1.2) * 0.12 + Math.sin(t * 0.9) * 0.14
            const depth = ny - shore
            lum = depth > 0 ? Math.min(1, 0.3 + depth * 1.6 + boost * 0.3) : Math.max(0, 0.14 - Math.abs(depth) * 0.4)
          } else if (mode === "liquid") {
            const slosh = 0.55 + Math.sin(nx * 7 + t * 2.2) * 0.11 + (interactive && p.active ? Math.sin((nx - p.x) * 10) * Math.exp(-Math.abs(nx - p.x) * 3) * 0.16 : 0)
            lum = ny > slosh ? Math.min(1, 0.4 + (ny - slosh) * 1.5 + boost * 0.35) : 0.08
          } else if (mode === "waves") {
            const wave = Math.sin(nx * 9 + t * 1.8 + Math.cos(ny * 6 - t)) * 0.5 + 0.5
            lum = Math.min(1, wave * 0.85 + boost * 0.35)
          } else {
            // tiles
            const v = Math.sin(c * 0.65 + t * 1.4) * Math.cos(r * 0.55 - t) * 0.5 + 0.5
            lum = Math.min(1, 0.18 + v * 0.58 + boost * 0.45)
            ctx.fillStyle = primaryColor
            ctx.globalAlpha = 0.06 + lum * 0.12
            ctx.fillRect(x + 1, y + 1, step - 2, step - 2)
          }

          if (lum < 0.06) continue
          const ch = glyphAt(lum)
          if (ch === " ") continue
          ctx.globalAlpha = Math.min(0.95, 0.15 + lum * 0.8)
          ctx.fillStyle = lum > 0.72 ? highlightColor : primaryColor
          ctx.fillText(ch, x + 2, y + 1)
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
  }, [mode, charset, primaryColor, highlightColor, backgroundColor, cellSize, speed, interactive, paused])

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
