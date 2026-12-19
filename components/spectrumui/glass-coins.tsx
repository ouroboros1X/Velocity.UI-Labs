"use client"

import * as React from "react"

export interface GlassCoinsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  coinCount?: number
  primaryColor?: string
  secondaryColor?: string
  backgroundColor?: string
  speed?: number
  interactive?: boolean
  paused?: boolean
  width?: number | string
  height?: number | string
}

/** Seamless flipping and flowing glowing glass coins canvas background with specular rim highlights and pointer depth tilt. */
export function GlassCoins({
  coinCount = 16,
  primaryColor = "#38bdf8",
  secondaryColor = "#a855f7",
  backgroundColor = "#060810",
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
}: GlassCoinsProps) {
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

    const total = Math.max(6, Math.min(32, Math.round(coinCount)))
    const coins = Array.from({ length: total }, (_, i) => ({
      u: i / total,
      lane: ((i * 53) % 100) / 100,
      radius: 18 + ((i * 19) % 24),
      phase: i * 1.15,
      spinRate: 1.1 + ((i * 7) % 5) * 0.25,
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
      const t = time * speed

      for (let i = 0; i < coins.length; i++) {
        const c = coins[i]
        const flow = ((c.u + t * 0.08) % 1 + 1) % 1
        const x = -c.radius * 2 + flow * (w + c.radius * 4)
        const baseY = h * (0.18 + c.lane * 0.64) + Math.sin(t * 0.9 + c.phase) * 18
        const ptrBoost =
          interactive && p.active
            ? Math.max(0, 1 - Math.hypot(x - p.x * w, baseY - p.y * h) / 150)
            : 0
        const flip = Math.cos(t * c.spinRate + c.phase + ptrBoost * 1.4)
        const scaleX = Math.max(0.16, Math.abs(flip))

        ctx.save()
        ctx.translate(x, baseY)
        ctx.rotate(Math.sin(t * 0.6 + c.phase) * 0.25)

        // Subtle glass coin thickness edge
        const rx = c.radius * scaleX
        const ry = c.radius
        const grad = ctx.createRadialGradient(-rx * 0.3, -ry * 0.3, 2, 0, 0, ry * 1.1)
        grad.addColorStop(0, "rgba(255,255,255,0.34)")
        grad.addColorStop(0.55, i % 2 === 0 ? primaryColor : secondaryColor)
        grad.addColorStop(1, "rgba(15,23,42,0.18)")

        ctx.globalAlpha = 0.26 + ptrBoost * 0.25
        ctx.beginPath()
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()

        ctx.globalAlpha = 0.55 + ptrBoost * 0.35
        ctx.lineWidth = 1.6
        ctx.strokeStyle = i % 2 === 0 ? primaryColor : secondaryColor
        ctx.stroke()

        // Inner specular ring
        ctx.globalAlpha = 0.32 + ptrBoost * 0.25
        ctx.beginPath()
        ctx.ellipse(0, 0, rx * 0.66, ry * 0.66, 0, 0, Math.PI * 2)
        ctx.strokeStyle = "#ffffff"
        ctx.lineWidth = 1
        ctx.stroke()
        ctx.restore()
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
  }, [coinCount, primaryColor, secondaryColor, backgroundColor, speed, interactive, paused])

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
