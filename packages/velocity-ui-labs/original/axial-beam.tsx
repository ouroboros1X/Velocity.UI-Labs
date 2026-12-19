"use client"

import * as React from "react"

export interface AxialBeamProps extends React.HTMLAttributes<HTMLDivElement> {
  ref?: React.Ref<AxialBeamHandle>
  intro?: boolean
  waveStrength?: number
  mode?: "fan" | "field" | "falling" | "nexus"
  spacing?: number
  depth?: number
  parallax?: number
  colors?: readonly string[]
  backgroundColor?: string
  blend?: "add" | "ink"
  originX?: number
  originY?: number
  angle?: number
  tilt?: number
  spread?: number
  rays?: number
  rayWidth?: number
  reach?: number
  swing?: number
  flicker?: number
  haze?: number
  intensity?: number
  speed?: number
  interactive?: boolean
  cursorBoost?: number
  cursorWidth?: number
  cursorRadius?: number
  clickPulse?: boolean
  pulseSpeed?: number
  pulseWidth?: number
  trailLength?: number
  motionBlur?: number
  bgGlow?: number
  grain?: number
  seed?: number
  paused?: boolean
  dpr?: number
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

export interface AxialBeamHandle {
  wave(x?: number, strength?: number): void
  replay(): void
}

/** Radial fan, parallel field, falling ray pulses and interactive nexus laser beams. */
export function AxialBeam({
  ref,
  intro = true,
  waveStrength = 1,
  mode = "fan",
  spacing = 0.27,
  depth = 1,
  parallax = 1,
  colors = ["#5227ff", "#b84dff", "#ff9ffc", "#ffe6fa"],
  backgroundColor = "#06040d",
  blend = "add",
  originX = 0.5,
  originY = -0.7,
  angle = 0,
  tilt = 20,
  spread = 34,
  rays = 10,
  rayWidth = 1,
  reach = 1.1,
  swing = 1,
  flicker = 0.6,
  haze = 1,
  intensity = 1,
  speed = 1,
  interactive = true,
  cursorBoost = 1,
  cursorWidth = 5,
  cursorRadius = 0.08,
  clickPulse = true,
  pulseSpeed = 0.45,
  pulseWidth = 0.04,
  trailLength = 0.5,
  motionBlur = 0.3,
  bgGlow = 1.2,
  grain = 0,
  seed = 0,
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
}: AxialBeamProps) {
  const waves = React.useRef<Array<{ x: number; at: number; strength: number }>>([])
  const clock = React.useRef(0)
  const replayAt = React.useRef(0)
  const redraw = React.useRef<(() => void) | null>(null)
  const host = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const pointer = React.useRef({ x: 0.5, y: 0.5, active: false })

  React.useImperativeHandle(
    ref,
    () => ({
      wave: (x = 0.5, strength = 1) => {
        waves.current.push({ x, at: clock.current, strength })
        redraw.current?.()
      },
      replay: () => {
        replayAt.current = clock.current
        redraw.current?.()
      },
    }),
    [],
  )

  React.useEffect(() => {
    const root = host.current
    const surface = canvas.current
    const ctx = surface?.getContext("2d")
    if (!root || !surface || !ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let w = 1
    let h = 1
    let frame = 0
    let last = 0
    let time = 0
    let visible = true

    const resize = () => {
      const r = root.getBoundingClientRect()
      w = Math.max(1, r.width)
      h = Math.max(1, r.height)
      const d = Math.min(Math.max(1, dpr), window.devicePixelRatio || 1)
      surface.width = Math.round(w * d)
      surface.height = Math.round(h * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      draw()
    }

    const draw = () => {
      clock.current = time
      ctx.clearRect(0, 0, w, h)
      if (backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor
        ctx.fillRect(0, 0, w, h)
      }

      const p = pointer.current
      const palette = colors.length ? colors : ["#5227ff", "#ff9ffc"]
      ctx.save()
      ctx.globalCompositeOperation = blend === "ink" ? "multiply" : "screen"
      waves.current = waves.current.filter((v) => time - v.at < 2.2)

      if (mode === "field") {
        const total = Math.max(1, Math.min(128, Math.round(rays)))
        const phase = time * speed
        if (haze > 0) {
          const g = ctx.createRadialGradient(originX * w, originY * h, 0, originX * w, originY * h, h * Math.max(0.1, reach))
          g.addColorStop(0, palette[0])
          g.addColorStop(1, "transparent")
          ctx.globalAlpha = Math.min(0.2, haze * 0.08 * intensity)
          ctx.fillStyle = g
          ctx.fillRect(0, 0, w, h)
        }
        for (let i = 0; i < total; i++) {
          const layer = (i % 3) / 2
          const shift = interactive && p.active ? (p.x - 0.5) * parallax * layer * 0.12 : 0
          const x = (i + 0.5) / total + shift + (originX - 0.5)
          const bw = Math.max(1, (w / total) * Math.max(0.02, spacing) * rayWidth * (1 + depth * layer))
          const pulse = 0.7 + 0.3 * Math.sin(phase * (0.6 + layer * 0.4) + i * 1.7 + seed)
          const a = Math.max(0, Math.min(1, intensity * (1 - flicker * 0.5 + flicker * 0.5 * pulse)))
          const g = ctx.createLinearGradient(0, 0, 0, h)
          g.addColorStop(0, "transparent")
          g.addColorStop(0.35, palette[i % palette.length])
          g.addColorStop(0.65, palette[(i + 1) % palette.length])
          g.addColorStop(1, "transparent")
          const flare = waves.current.reduce(
            (sum, v) =>
              sum +
              Math.max(0, 1 - Math.abs(Math.abs(x - v.x) - (time - v.at) * 0.55) * 12) *
                v.strength *
                waveStrength *
                Math.max(0, 1 - (time - v.at) / 2),
            0,
          )
          const introFade = intro && !reduced.matches ? Math.min(1, Math.max(0, (time - replayAt.current) * 2 - (i / total) * 0.7)) : 1
          ctx.globalAlpha = Math.min(1, (a + flare) * introFade)
          ctx.shadowColor = palette[i % palette.length]
          ctx.shadowBlur = h * 0.025 * haze
          ctx.fillStyle = g
          ctx.fillRect(x * w - bw / 2, 0, bw, h)
        }
      } else if (mode === "falling") {
        const count = Math.max(4, Math.min(72, Math.round(rays)))
        const ox = originX * w
        const oy = originY <= 0 ? originY * h : h * (1 - originY)
        if (bgGlow > 0) {
          const glow = ctx.createRadialGradient(ox, Math.max(0, oy), 0, ox, Math.max(0, oy), h * Math.max(0.4, reach))
          glow.addColorStop(0, palette[0])
          glow.addColorStop(0.45, palette[1 % palette.length])
          glow.addColorStop(1, "transparent")
          ctx.globalAlpha = Math.min(0.36, 0.14 * bgGlow * intensity)
          ctx.fillStyle = glow
          ctx.fillRect(0, 0, w, h)
        }
        const spreadRad = Math.max(4, spread) * (Math.PI / 180)
        const base = ((angle + 90) * Math.PI) / 180
        const len = Math.hypot(w, h) * Math.max(0.4, reach)
        const pw = Math.max(0.015, pulseWidth + motionBlur * 0.12)
        const trail = Math.max(0.1, trailLength)
        for (let i = 0; i < count; i++) {
          const u = count === 1 ? 0 : (i / (count - 1)) * 2 - 1
          const theta = base + u * spreadRad + Math.sin(time * speed * 0.4 + i + seed) * swing * 0.018
          const dx = Math.cos(theta)
          const dy = Math.sin(theta)
          const widthPx = Math.max(1, rayWidth * w * 0.0055)
          const progress = ((time * speed * pulseSpeed * (0.75 + ((i * 37) % 13) * 0.04) + ((i * 0.618 + seed * 0.19) % 1)) % 1 + 1) % 1
          const head = Math.max(0.02, Math.min(0.98, progress))
          const tail = Math.max(0, head - pw - trail * 0.35)
          const hover = interactive && p.active ? Math.max(0, 1 - Math.abs(u - (p.x - 0.5) * 2) * 3.2) * cursorBoost : 0
          const grad = ctx.createLinearGradient(ox, oy, ox + dx * len, oy + dy * len)
          const c0 = palette[i % palette.length]
          const c1 = palette[(i + 1) % palette.length]
          grad.addColorStop(0, "transparent")
          if (tail > 0.02) grad.addColorStop(tail, "transparent")
          grad.addColorStop(Math.max(0.01, Math.min(0.99, (tail + head) * 0.5)), c0)
          grad.addColorStop(head, c1)
          grad.addColorStop(Math.min(1, head + 0.03), "transparent")
          ctx.globalAlpha = Math.min(1, (0.28 + hover * 0.45) * intensity)
          ctx.strokeStyle = c0
          ctx.lineWidth = widthPx
          ctx.beginPath()
          ctx.moveTo(ox, oy)
          ctx.lineTo(ox + dx * len, oy + dy * len)
          ctx.stroke()

          ctx.globalAlpha = Math.min(1, (0.75 + hover * 0.25) * intensity)
          ctx.strokeStyle = grad
          ctx.lineWidth = widthPx * (1.8 + motionBlur)
          ctx.shadowColor = c1
          ctx.shadowBlur = h * 0.02 * Math.max(0.4, haze)
          ctx.beginPath()
          ctx.moveTo(ox, oy)
          ctx.lineTo(ox + dx * len, oy + dy * len)
          ctx.stroke()
          ctx.shadowBlur = 0
        }
      } else if (mode === "nexus") {
        const count = Math.max(6, Math.min(48, Math.round(rays)))
        const cx = (originX === 0.5 && originY === -0.7 ? 0.5 : originX) * w
        const cy = (originY === -0.7 ? 0.5 : 1 - originY) * h
        const radius = Math.hypot(w, h) * 0.68 * Math.max(0.3, reach)
        const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.36)
        core.addColorStop(0, palette[palette.length - 1] || "#fff")
        core.addColorStop(0.25, palette[0])
        core.addColorStop(1, "transparent")
        ctx.globalAlpha = Math.min(0.85, 0.45 * haze * intensity)
        ctx.fillStyle = core
        ctx.fillRect(0, 0, w, h)

        const px = p.x * w
        const py = p.y * h
        const hoverDist = Math.max(18, Math.min(w, h) * Math.max(0.02, cursorRadius * 2.2))

        for (let i = 0; i < count; i++) {
          const jitter = (((i * 197 + seed * 41) % 100) / 100 - 0.5) * 0.22
          const theta = (i / count) * Math.PI * 2 + jitter + Math.sin(time * speed * 0.6 + i + seed) * 0.06 * swing
          const dx = Math.cos(theta)
          const dy = Math.sin(theta)
          const proj = interactive && p.active ? Math.max(0, (px - cx) * dx + (py - cy) * dy) : 0
          const perp = interactive && p.active ? Math.abs((px - cx) * dy - (py - cy) * dx) : hoverDist * 2
          const touched = interactive && p.active && proj > 0 ? Math.max(0, 1 - perp / hoverDist) : 0
          const waveFlash = clickPulse
            ? waves.current.reduce((sum, v) => sum + Math.max(0, 1 - Math.abs((time - v.at) * 1.4 - (i % 5) * 0.08) * 3.5) * v.strength, 0)
            : 0
          const col = palette[i % palette.length]
          const col2 = palette[(i + 1) % palette.length]
          const grad = ctx.createLinearGradient(cx, cy, cx + dx * radius, cy + dy * radius)
          grad.addColorStop(0, palette[palette.length - 1] || "#fff")
          grad.addColorStop(0.28, col)
          grad.addColorStop(0.8, col2)
          grad.addColorStop(1, "transparent")
          ctx.globalAlpha = Math.min(1, intensity * (0.24 + 0.14 * Math.sin(time * speed * 1.4 + i) + touched * cursorBoost * 0.68 + waveFlash * 0.7))
          ctx.lineWidth = Math.max(1, rayWidth * (1.6 + touched * 2.4 + waveFlash * 2))
          ctx.strokeStyle = grad
          ctx.shadowColor = col2
          ctx.shadowBlur = 8 + touched * 16 + waveFlash * 18
          ctx.beginPath()
          ctx.moveTo(cx, cy)
          ctx.lineTo(cx + dx * radius, cy + dy * radius)
          ctx.stroke()
          ctx.shadowBlur = 0
        }
        ctx.globalAlpha = Math.min(1, 0.9 * intensity)
        ctx.fillStyle = palette[palette.length - 1] || "#fff"
        ctx.beginPath()
        ctx.arc(cx, cy, Math.max(3, Math.min(w, h) * 0.016), 0, Math.PI * 2)
        ctx.fill()
      } else {
        const count = Math.max(1, Math.min(16, Math.round(rays)))
        const base = ((angle - 90) * Math.PI) / 180
        const spreadRad = Math.max(0, spread) * (Math.PI / 180)
        if (haze > 0) {
          const g = ctx.createRadialGradient(originX * w, originY * h, 0, originX * w, originY * h, h * Math.max(0.1, reach))
          g.addColorStop(0, palette[0])
          g.addColorStop(1, "transparent")
          ctx.globalAlpha = Math.min(0.2, haze * 0.08 * intensity)
          ctx.fillStyle = g
          ctx.fillRect(0, 0, w, h)
        }
        for (let i = 0; i < count; i++) {
          const t = count === 1 ? 0 : (i / (count - 1)) * 2 - 1
          const phase = time * speed * 0.7 + i * 0.91 + seed * 1.73
          const sway = Math.sin(phase) * swing * 0.035
          const theta = base + t * spreadRad + sway + ((tilt * Math.PI) / 180) * t * 0.18
          const dist = h * Math.max(0.1, reach)
          const dx = Math.sin(theta)
          const dy = -Math.cos(theta)
          const x0 = originX * w
          const y0 = h * (1 - originY)
          const half = Math.max(1, ((dist * spreadRad) / count) * 0.33 * rayWidth)
          const hover =
            interactive && p.active ? Math.max(0, 1 - Math.abs(t * spread * 2 - (p.x - 0.5) * spread * 2) / Math.max(1, cursorWidth)) : 0
          const fluct = 1 - flicker * 0.3 * (0.5 + 0.5 * Math.sin(phase * 2))
          const alpha = Math.max(0, Math.min(1, intensity * fluct * (0.22 + hover * cursorBoost * 0.55)))
          ctx.save()
          ctx.translate(x0, y0)
          ctx.rotate(Math.atan2(dy, dx))
          const grad = ctx.createLinearGradient(0, -half, 0, half)
          palette.slice(0, 4).forEach((c, j) => grad.addColorStop(j / Math.max(1, Math.min(4, palette.length) - 1), c))
          ctx.globalAlpha = alpha
          ctx.shadowColor = palette[Math.min(1, palette.length - 1)] || "#fff"
          ctx.shadowBlur = h * 0.035 * haze
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.moveTo(0, -half * 0.16)
          ctx.lineTo(dist, -half * (0.12 + 0.015 * (1 + Math.sin(i * 7.1 + seed))))
          ctx.lineTo(dist, half * (0.12 + 0.015 * (1 + Math.sin(i * 7.1 + seed))))
          ctx.lineTo(0, half * 0.16)
          ctx.closePath()
          ctx.fill()
          ctx.restore()
        }
      }

      ctx.restore()
      if (grain > 0) {
        let x = seed + Math.floor(time * 12) + 1
        ctx.fillStyle = "#fff"
        ctx.globalAlpha = Math.min(0.1, grain * 0.1)
        for (let n = 0; n < Math.min(1200, Math.floor(w * h * 0.00035)); n++) {
          x = (x * 16807) % 2147483647
          const px = (x / 2147483647) * w
          x = (x * 16807) % 2147483647
          ctx.fillRect(px, (x / 2147483647) * h, 1, 1)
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
    ro.observe(root)
    io.observe(root)
    resize()
    if (!paused && !reduced.matches) frame = requestAnimationFrame(tick)
    return () => {
      redraw.current = null
      ro.disconnect()
      io.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [
    mode,
    intro,
    waveStrength,
    spacing,
    depth,
    parallax,
    colors.join("|"),
    backgroundColor,
    blend,
    originX,
    originY,
    angle,
    tilt,
    spread,
    rays,
    rayWidth,
    reach,
    swing,
    flicker,
    haze,
    intensity,
    speed,
    interactive,
    cursorBoost,
    cursorWidth,
    cursorRadius,
    clickPulse,
    pulseSpeed,
    pulseWidth,
    trailLength,
    motionBlur,
    bgGlow,
    grain,
    seed,
    paused,
    dpr,
  ])

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    const r = e.currentTarget.getBoundingClientRect()
    pointer.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, active: true }
    redraw.current?.()
  }
  const leave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e)
    pointer.current.active = false
    redraw.current?.()
  }
  const click = (e: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(e)
    if (interactive && (mode === "field" || (mode === "nexus" && clickPulse))) {
      const r = e.currentTarget.getBoundingClientRect()
      waves.current.push({ x: (e.clientX - r.left) / r.width, at: clock.current, strength: 1 })
      redraw.current?.()
    }
  }

  return (
    <div
      ref={host}
      className={["velocity-axial-beam", className].filter(Boolean).join(" ")}
      onPointerMove={move}
      onPointerLeave={leave}
      {...props}
      onClick={click}
      style={{ width, height, ...style } as React.CSSProperties}
    >
      <canvas ref={canvas} aria-hidden="true" />
      <div className="velocity-axial-beam__content">{children}</div>
      <style>{`.velocity-axial-beam{position:relative;display:block;min-height:240px;overflow:hidden;isolation:isolate;touch-action:pan-y}.velocity-axial-beam>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}.velocity-axial-beam__content{position:relative;z-index:1;display:grid;place-items:center;min-height:inherit;pointer-events:none}.velocity-axial-beam__content>*{pointer-events:auto}`}</style>
    </div>
  )
}
