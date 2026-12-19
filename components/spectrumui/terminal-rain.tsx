"use client"

import * as React from "react"

export interface TerminalRainProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: "rain" | "stream" | "sonar"
  charset?: string
  color?: string
  highlightColor?: string
  backgroundColor?: string
  fontSize?: number
  speed?: number
  density?: number
  interactive?: boolean
  paused?: boolean
  dpr?: number
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

/** Layered ASCII character rain, flowing glyph ribbons and sweeping sonar ping matrix on Canvas2D. */
export function TerminalRain({
  mode = "rain",
  charset = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%+=*",
  color = "#22c55e",
  highlightColor = "#bbf7d0",
  backgroundColor = "#040806",
  fontSize = 13,
  speed = 1,
  density = 1,
  interactive = true,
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
}: TerminalRainProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const pointer = React.useRef({ x: 0.5, y: 0.5, active: false })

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
      ctx.fillStyle = backgroundColor
      ctx.fillRect(0, 0, w, h)

      const cell = Math.max(10, Math.round(fontSize / Math.max(0.5, Math.min(1.5, density))))
      const cols = Math.max(1, Math.floor(w / cell))
      const rows = Math.max(1, Math.floor(h / cell))
      ctx.font = `${cell - 1}px ui-monospace, SFMono-Regular, Menlo, monospace`
      ctx.textBaseline = "top"

      const ptr = pointer.current
      const glyph = (i: number) => charset[((i % charset.length) + charset.length) % charset.length]

      if (mode === "sonar") {
        const cx = (interactive && ptr.active ? ptr.x : 0.5) * w
        const cy = (interactive && ptr.active ? ptr.y : 0.5) * h
        const maxR = Math.hypot(w, h) * 0.55
        const pingR = ((time * speed * 160) % maxR + maxR) % maxR
        for (let r = 0; r < rows; r++) {
          for (let col = 0; col < cols; col++) {
            const x = col * cell
            const y = r * cell
            const dist = Math.hypot(x - cx, y - cy)
            const ring = Math.max(0, 1 - Math.abs(dist - pingR) / (cell * 4.5))
            ctx.globalAlpha = 0.08 + ring * 0.85
            ctx.fillStyle = ring > 0.65 ? highlightColor : color
            const idx = col * 13 + r * 7 + Math.floor(time * 4 * speed)
            ctx.fillText(glyph(idx), x, y)
          }
        }
      } else if (mode === "stream") {
        for (let r = 0; r < rows; r++) {
          const waveY = Math.sin(time * speed * 1.4 + r * 0.35)
          const shift = Math.floor(time * speed * (4 + (r % 3) * 2))
          for (let col = 0; col < cols; col++) {
            const ribbon = Math.sin((col / cols) * Math.PI * 3 + time * speed + r * 0.45) * 0.5 + 0.5
            const near = interactive && ptr.active ? Math.max(0, 1 - Math.hypot(col / cols - ptr.x, r / rows - ptr.y) * 4) : 0
            const alpha = Math.min(1, 0.06 + ribbon * 0.45 + near * 0.65)
            ctx.globalAlpha = alpha
            ctx.fillStyle = ribbon > 0.85 || near > 0.5 ? highlightColor : color
            ctx.fillText(glyph(col + shift + Math.round(waveY * 3)), col * cell, r * cell)
          }
        }
      } else {
        for (let col = 0; col < cols; col++) {
          const colSpeed = 2.5 + ((col * 37) % 11) * 0.45
          const head = ((time * speed * colSpeed + ((col * 19) % rows)) % (rows + 8))
          const trail = 8 + ((col * 7) % 6)
          for (let r = 0; r < rows; r++) {
            const dist = head - r
            if (dist < 0 || dist > trail) continue
            const near = interactive && ptr.active ? Math.max(0, 1 - Math.hypot(col / cols - ptr.x, r / rows - ptr.y) * 4.5) : 0
            const isHead = dist < 1.2
            ctx.globalAlpha = Math.min(1, (1 - dist / trail) * 0.85 + near * 0.4)
            ctx.fillStyle = isHead ? highlightColor : color
            const idx = col * 29 + r * 11 + Math.floor(time * 8 * speed)
            ctx.fillText(glyph(idx), col * cell, r * cell)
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
  }, [mode, charset, color, highlightColor, backgroundColor, fontSize, speed, density, interactive, paused, dpr])

  return (
    <div
      ref={host}
      onPointerMove={(e) => {
        onPointerMove?.(e)
        if (!interactive || e.pointerType === "touch") return
        const r = e.currentTarget.getBoundingClientRect()
        pointer.current = { x: (e.clientX - r.left) / Math.max(1, r.width), y: (e.clientY - r.top) / Math.max(1, r.height), active: true }
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        pointer.current.active = false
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
