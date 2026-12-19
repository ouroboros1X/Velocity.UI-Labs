"use client"

import * as React from "react"

export interface FlamePathsProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<FlamePathsHandle>
  colors?: readonly [string, string]
  backgroundColor?: string
  origin?: "top" | "bottom"
  speed?: number
  length?: number
  brightness?: number
  glow?: number
  core?: number
  flicker?: number
  waveAmplitude?: number
  waveFrequency?: number
  innerFrequency?: number
  interactive?: boolean
  gustStrength?: number
  flareStrength?: number
  paused?: boolean
  dpr?: number
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

export interface FlamePathsHandle {
  flare(strength?: number, x?: number): void
  replay(): void
}

/** Flowing luminous flame tongues that sway with pointer gusts and erupt in stackable flares. */
export function FlamePaths({
  ref,
  colors = ["#6600ff", "#ff3300"],
  backgroundColor = "#060409",
  origin = "bottom",
  speed = 0.55,
  length = 1,
  brightness = 1,
  glow = 1,
  core = 0.9,
  flicker = 0.5,
  waveAmplitude = 1,
  waveFrequency = 1,
  innerFrequency = 1.4,
  interactive = true,
  gustStrength = 1,
  flareStrength = 1,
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
}: FlamePathsProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const pointer = React.useRef({ x: 0.5, y: 0.5, vx: 0, active: false })
  const flares = React.useRef<Array<{ x: number; at: number; power: number }>>([])
  const clock = React.useRef(0)
  const introAt = React.useRef(0)
  const redraw = React.useRef<(() => void) | null>(null)

  React.useImperativeHandle(
    ref,
    () => ({
      flare: (strength = 1, x = 0.5) => {
        flares.current.push({ x, at: clock.current, power: strength * flareStrength })
        redraw.current?.()
      },
      replay: () => {
        introAt.current = clock.current
        flares.current = []
        redraw.current?.()
      },
    }),
    [flareStrength],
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

      const introGain = reduced.matches ? 1 : Math.min(1, Math.max(0.15, (time - introAt.current) * 1.4))
      flares.current = flares.current.filter((f) => time - f.at < 1.8)
      const p = pointer.current
      const tongues = 16
      const fromTop = origin === "top"

      ctx.save()
      ctx.globalCompositeOperation = "screen"
      for (let i = 0; i < tongues; i++) {
        const u = (i + 0.5) / tongues
        const baseX = u * w
        const phase = time * speed * (1.8 + (i % 4) * 0.28) + i * 1.37
        const flareBoost = flares.current.reduce((sum, f) => {
          const age = time - f.at
          const dist = Math.abs(u - f.x)
          return sum + Math.max(0, 1 - dist * 2.8) * Math.max(0, 1 - age / 1.8) * f.power
        }, 0)
        const ptrPull = interactive && p.active ? Math.max(0, 1 - Math.abs(u - p.x) * 3) * gustStrength : 0
        const reach = h * Math.min(0.95, (0.46 + 0.22 * Math.sin(phase * 0.7) * flicker + flareBoost * 0.28) * length * introGain)
        const rootY = fromTop ? 0 : h
        const tipY = fromTop ? reach : h - reach
        const tongueW = Math.max(18, (w / tongues) * (1.35 + flareBoost * 0.45))

        ctx.beginPath()
        const steps = 22
        for (let s = 0; s <= steps; s++) {
          const k = s / steps
          const y = rootY + (tipY - rootY) * k
          const sway =
            Math.sin(k * Math.PI * 2 * waveFrequency - phase) * 18 * waveAmplitude * k +
            Math.sin(k * Math.PI * 4 * innerFrequency + phase * 1.4) * 7 * waveAmplitude * k +
            (ptrPull * (p.x - u) * 70 + p.vx * 24) * k
          const half = tongueW * Math.pow(1 - k, 0.75) * 0.65
          const x = baseX + sway - half
          if (s === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        for (let s = steps; s >= 0; s--) {
          const k = s / steps
          const y = rootY + (tipY - rootY) * k
          const sway =
            Math.sin(k * Math.PI * 2 * waveFrequency - phase) * 18 * waveAmplitude * k +
            Math.sin(k * Math.PI * 4 * innerFrequency + phase * 1.4) * 7 * waveAmplitude * k +
            (ptrPull * (p.x - u) * 70 + p.vx * 24) * k
          const half = tongueW * Math.pow(1 - k, 0.75) * 0.65
          ctx.lineTo(baseX + sway + half, y)
        }
        ctx.closePath()

        const grad = ctx.createLinearGradient(baseX, rootY, baseX, tipY)
        grad.addColorStop(0, core > 0.4 ? "#fff5e6" : colors[1])
        grad.addColorStop(0.26, colors[1])
        grad.addColorStop(0.72, colors[0])
        grad.addColorStop(1, "transparent")
        ctx.fillStyle = grad
        ctx.shadowColor = colors[1]
        ctx.shadowBlur = 16 * glow
        ctx.globalAlpha = Math.min(0.85, (0.28 + 0.14 * flicker + flareBoost * 0.35 + ptrPull * 0.2) * brightness)
        ctx.fill()
      }
      ctx.restore()
    }

    redraw.current = draw
    const tick = (now: number) => {
      if (last) time += Math.min(48, now - last) * 0.001
      last = now
      pointer.current.vx *= 0.9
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
  }, [colors.join("|"), backgroundColor, origin, speed, length, brightness, glow, core, flicker, waveAmplitude, waveFrequency, innerFrequency, interactive, gustStrength, flareStrength, paused, dpr])

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    if (e.pointerType === "touch") return
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / Math.max(1, r.width)
    pointer.current = { x: nx, y: (e.clientY - r.top) / Math.max(1, r.height), vx: nx - pointer.current.x, active: true }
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
      const r = e.currentTarget.getBoundingClientRect()
      flares.current.push({ x: (e.clientX - r.left) / Math.max(1, r.width), at: clock.current, power: flareStrength })
      redraw.current?.()
    }
  }

  return (
    <div
      ref={host}
      className={["velocity-flame-paths", className].filter(Boolean).join(" ")}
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
