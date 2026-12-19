"use client"

import * as React from "react"

export type NeuralWebMode = "filaments" | "flash" | "ribbons" | "tides" | "funnel" | "horizon"

export interface NeuralWebProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  mode?: NeuralWebMode
  primaryColor?: string
  secondaryColor?: string
  backgroundColor?: string
  strandCount?: number
  speed?: number
  interactive?: boolean
  paused?: boolean
  width?: number | string
  height?: number | string
}

/** Interactive neural filaments, interference ribbons, concentric tides, spiral funnel and glowing horizon lines. */
export function NeuralWeb({
  mode = "filaments",
  primaryColor = "#38bdf8",
  secondaryColor = "#a855f7",
  backgroundColor = "#05070d",
  strandCount = 14,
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
  onClick,
  ...props
}: NeuralWebProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const ptr = React.useRef({ x: 0.5, y: 0.5, active: false, pulse: 0 })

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

    const count = Math.max(4, Math.min(32, Math.round(strandCount)))

    const draw = () => {
      ctx.fillStyle = backgroundColor
      ctx.fillRect(0, 0, w, h)
      const p = ptr.current
      if (p.pulse > 0.005) p.pulse *= 0.94
      else p.pulse = 0

      const px = (interactive && p.active ? p.x : 0.5 + Math.sin(time * 0.4) * 0.12) * w
      const py = (interactive && p.active ? p.y : 0.5 + Math.cos(time * 0.35) * 0.08) * h
      const t = time * speed

      ctx.save()
      ctx.globalCompositeOperation = "screen"

      if (mode === "tides") {
        const cx = w * 0.5
        const cy = h * 0.5
        for (let i = 0; i < count; i++) {
          const frac = i / count
          const pinch = 0.25 + Math.abs(Math.sin(t * 0.6 + frac * Math.PI)) * 0.45
          ctx.beginPath()
          for (let s = 0; s <= 48; s++) {
            const u = s / 48
            const x = u * w
            const waist = 1 - Math.exp(-Math.pow((x - px) / (w * 0.24), 2)) * (0.55 - p.pulse * 0.3)
            const y = cy + (frac - 0.5) * h * 0.78 * pinch * waist + Math.sin(u * Math.PI * 3 + t + i * 0.4) * 14
            if (s === 0) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          }
          ctx.strokeStyle = i % 2 === 0 ? primaryColor : secondaryColor
          ctx.globalAlpha = 0.22 + (1 - Math.abs(frac - 0.5) * 1.4) * 0.45
          ctx.lineWidth = 1.4
          ctx.stroke()
        }
        const glow = ctx.createRadialGradient(px, cy, 4, px, cy, Math.min(w, h) * 0.28)
        glow.addColorStop(0, primaryColor)
        glow.addColorStop(1, "transparent")
        ctx.globalAlpha = 0.35 + p.pulse * 0.35
        ctx.fillStyle = glow
        ctx.fillRect(0, 0, w, h)
      } else if (mode === "funnel") {
        const cx = w * 0.5 + (px - w * 0.5) * 0.16
        const cy = h * 0.5 + (py - h * 0.5) * 0.16
        for (let i = 0; i < count; i++) {
          const baseAngle = (i / count) * Math.PI * 2 + t * 0.35
          ctx.beginPath()
          for (let s = 0; s <= 44; s++) {
            const u = s / 44
            const radius = (0.04 + Math.pow(u, 1.45) * 0.58) * Math.min(w, h)
            const spin = baseAngle + u * 5.2 - t * 0.7
            const x = cx + Math.cos(spin) * radius * (w / Math.min(w, h)) * 0.85
            const y = cy + Math.sin(spin) * radius * 0.72 + (0.5 - u) * h * 0.28
            if (s === 0) ctx.moveTo(x, y)
            else ctx.lineTo(x, y)
          }
          ctx.strokeStyle = i % 2 === 0 ? primaryColor : secondaryColor
          ctx.globalAlpha = 0.28 + ((i % 3) / 3) * 0.35
          ctx.lineWidth = 1.4
          ctx.stroke()
        }
      } else if (mode === "horizon") {
        const horizonY = h * 0.78
        for (let i = 0; i < count; i++) {
          const u = (i + 0.5) / count
          const startX = u * w
          const sway = Math.sin(t * 1.1 + i * 0.7) * 28 + (px - startX) * (interactive && p.active ? 0.16 : 0)
          const rise = h * (0.42 + ((i * 19) % 7) * 0.06)
          const grad = ctx.createLinearGradient(startX, horizonY, startX + sway, horizonY - rise)
          grad.addColorStop(0, primaryColor)
          grad.addColorStop(0.65, secondaryColor)
          grad.addColorStop(1, "transparent")
          ctx.beginPath()
          ctx.moveTo(startX, horizonY + 12)
          ctx.quadraticCurveTo(startX + sway * 0.45, horizonY - rise * 0.55, startX + sway, horizonY - rise)
          ctx.strokeStyle = grad
          ctx.globalAlpha = 0.55
          ctx.lineWidth = 1.6
          ctx.stroke()
        }
        const hGlow = ctx.createRadialGradient(w * 0.5, horizonY, 8, w * 0.5, horizonY, w * 0.55)
        hGlow.addColorStop(0, primaryColor)
        hGlow.addColorStop(1, "transparent")
        ctx.globalAlpha = 0.32
        ctx.fillStyle = hGlow
        ctx.fillRect(0, horizonY - 90, w, 150)
      } else if (mode === "ribbons") {
        for (let r = 0; r < 2; r++) {
          const ribbonCol = r === 0 ? primaryColor : secondaryColor
          for (let s = 0; s < Math.max(4, Math.floor(count / 2)); s++) {
            ctx.beginPath()
            for (let k = 0; k <= 50; k++) {
              const u = k / 50
              const x = u * w
              const phase = t * (1.2 + r * 0.3) + s * 0.18 + u * 6.2
              const pull = Math.exp(-Math.hypot(x - px, h * 0.5 - py) / (w * 0.25)) * 28 * (interactive && p.active ? 1 : 0.3)
              const y = h * 0.5 + Math.sin(phase) * h * 0.22 * (r === 0 ? 1 : -1) + Math.cos(u * 9 - t) * 14 + pull * (r === 0 ? -1 : 1)
              if (k === 0) ctx.moveTo(x, y)
              else ctx.lineTo(x, y)
            }
            ctx.strokeStyle = ribbonCol
            ctx.globalAlpha = 0.26 + p.pulse * 0.35
            ctx.lineWidth = 1.4
            ctx.stroke()
          }
        }
      } else {
        // filaments or flash
        const isFlash = mode === "flash"
        const nodeList: { x: number; y: number }[] = []
        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2 + t * (isFlash ? 0.55 : 0.22)
          const rx = w * (0.22 + ((i * 37) % 10) * 0.025)
          const ry = h * (0.2 + ((i * 53) % 10) * 0.024)
          const nx = w * 0.5 + Math.cos(a) * rx + Math.sin(t * 0.9 + i) * 26
          const ny = h * 0.5 + Math.sin(a * 1.15) * ry + Math.cos(t * 0.8 + i) * 18
          nodeList.push({ x: nx, y: ny })
        }
        for (let i = 0; i < nodeList.length; i++) {
          const a = nodeList[i]
          const nearPtr = Math.max(0, 1 - Math.hypot(a.x - px, a.y - py) / (Math.min(w, h) * 0.45))
          ctx.beginPath()
          ctx.moveTo(px, py)
          ctx.quadraticCurveTo((px + a.x) * 0.5 + Math.sin(t * 2 + i) * 24, (py + a.y) * 0.5 - Math.cos(t * 1.7 + i) * 24, a.x, a.y)
          ctx.strokeStyle = i % 2 === 0 ? primaryColor : secondaryColor
          ctx.globalAlpha = (isFlash ? 0.24 : 0.16) + nearPtr * 0.45 + p.pulse * 0.4
          ctx.lineWidth = isFlash && ((Math.floor(t * 5) + i) % 5 === 0 || p.pulse > 0.2) ? 2.1 : 1.1
          ctx.stroke()

          const b = nodeList[(i + 3) % nodeList.length]
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.quadraticCurveTo(w * 0.5, h * 0.5, b.x, b.y)
          ctx.globalAlpha = 0.12 + nearPtr * 0.22
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }
      ctx.restore()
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
  }, [mode, primaryColor, secondaryColor, backgroundColor, strandCount, speed, interactive, paused])

  return (
    <div
      ref={host}
      onPointerMove={(e) => {
        onPointerMove?.(e)
        if (!interactive || e.pointerType === "touch") return
        const r = e.currentTarget.getBoundingClientRect()
        ptr.current.x = (e.clientX - r.left) / Math.max(1, r.width)
        ptr.current.y = (e.clientY - r.top) / Math.max(1, r.height)
        ptr.current.active = true
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        ptr.current.active = false
      }}
      onClick={(e) => {
        onClick?.(e)
        ptr.current.pulse = 1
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
