"use client"

import * as React from "react"

export interface HorizonBloomProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<HorizonBloomHandle>
  colors?: readonly [string, string, string]
  backgroundColor?: string
  roll?: number
  lift?: number
  bloom?: number
  atmosphere?: number
  stars?: number
  grain?: number
  interactive?: boolean
  intro?: boolean
  paused?: boolean
  dpr?: number
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

export interface HorizonBloomHandle {
  bloom(strength?: number): void
  replay(): void
}

/** Atmospheric sunrise breaking over the glowing curvature of a dark planetary limb. */
export function HorizonBloom({
  ref,
  colors = ["#fff4d6", "#ff7a45", "#4338ca"],
  backgroundColor = "#04050c",
  roll = -8,
  lift = 0.16,
  bloom = 1,
  atmosphere = 1,
  stars = 0.65,
  grain = 0.04,
  interactive = true,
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
  onClick,
  ...props
}: HorizonBloomProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const pointer = React.useRef({ x: 0.5, y: 0.5, active: false })
  const surges = React.useRef<Array<{ at: number; power: number }>>([])
  const clock = React.useRef(0)
  const introAt = React.useRef(0)
  const redraw = React.useRef<(() => void) | null>(null)

  React.useImperativeHandle(
    ref,
    () => ({
      bloom: (strength = 1) => {
        surges.current.push({ at: clock.current, power: strength })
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

    const starField = Array.from({ length: 70 }, (_, i) => {
      const a = ((i + 1) * 7919) % 997
      const b = ((i + 1) * 3571) % 991
      return [a / 997, (b / 991) * 0.72, 0.5 + ((i * 17) % 10) / 10] as const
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

      const introGain = intro && !reduced.matches ? Math.min(1, Math.max(0.05, (time - introAt.current) * 0.85)) : 1
      surges.current = surges.current.filter((s) => time - s.at < 2)
      const surgeBoost = surges.current.reduce((sum, s) => sum + Math.max(0, 1 - (time - s.at) / 2) * s.power, 0)
      const p = pointer.current
      const px = interactive && p.active ? (p.x - 0.5) * 0.14 : 0
      const py = interactive && p.active ? (p.y - 0.5) * 0.08 : 0

      if (stars > 0) {
        ctx.fillStyle = "#ffffff"
        for (let i = 0; i < starField.length; i++) {
          const [sx, sy, sr] = starField[i]
          ctx.globalAlpha = Math.min(0.85, stars * (0.25 + 0.5 * (Math.sin(time * 1.4 + i) * 0.5 + 0.5)))
          ctx.beginPath()
          ctx.arc((sx + px * 0.15) * w, (sy + py * 0.15) * h, sr, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = 1
      }

      const planetR = Math.max(w, h) * 1.05
      const tiltRad = (roll * Math.PI) / 180
      const sunX = w * (0.5 + px + Math.sin(time * 0.3) * 0.03)
      const horizonY = h * (0.88 - lift + py * 0.5)
      const sunY = horizonY - h * 0.03

      // Sunrise atmospheric bloom
      ctx.save()
      ctx.globalCompositeOperation = "screen"
      const rad = Math.max(w, h) * (0.55 + bloom * 0.25 + surgeBoost * 0.2) * introGain
      const glow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, rad)
      glow.addColorStop(0, colors[0])
      glow.addColorStop(0.24, colors[1])
      glow.addColorStop(0.58, colors[2])
      glow.addColorStop(1, "transparent")
      ctx.globalAlpha = Math.min(1, (0.82 + surgeBoost * 0.25) * atmosphere * introGain)
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)
      ctx.restore()

      // Planetary limb silhouette
      ctx.save()
      ctx.translate(w * 0.5, horizonY + planetR)
      ctx.rotate(tiltRad)
      ctx.beginPath()
      ctx.arc(0, 0, planetR, 0, Math.PI * 2)
      ctx.fillStyle = backgroundColor
      ctx.fill()

      // Thin rim atmosphere scatter
      ctx.strokeStyle = colors[1]
      ctx.lineWidth = Math.max(2, 4 * atmosphere)
      ctx.shadowColor = colors[0]
      ctx.shadowBlur = 18 * bloom
      ctx.globalAlpha = Math.min(0.95, 0.72 * introGain * atmosphere)
      ctx.beginPath()
      ctx.arc(0, 0, planetR - 1, -Math.PI * 0.72, -Math.PI * 0.28)
      ctx.stroke()
      ctx.restore()

      if (grain > 0) {
        let s = Math.floor(time * 12) + 7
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
  }, [colors.join("|"), backgroundColor, roll, lift, bloom, atmosphere, stars, grain, interactive, intro, paused, dpr])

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
  const click = (e: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(e)
    if (interactive) {
      surges.current.push({ at: clock.current, power: 1 })
      redraw.current?.()
    }
  }

  return (
    <div
      ref={host}
      className={["velocity-horizon-bloom", className].filter(Boolean).join(" ")}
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
