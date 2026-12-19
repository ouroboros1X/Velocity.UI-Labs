"use client"

import * as React from "react"

export interface GradientBarsProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: "bars" | "chroma-blinds" | "rolling-blinds" | "shadow-bars"
  barCount?: number
  gradientPower?: number
  balance?: number
  speed?: number
  phaseSpread?: number
  mirrorRepeat?: number
  alternateDirection?: number
  invertSpeed?: number
  phaseRange?: number
  curvePower?: number
  easingMode?: 0 | 1 | 2
  vertical?: boolean
  color?: string
  colors?: readonly [string, string, string]
  backgroundColor?: string
  angle?: number
  zoom?: number
  lineSharpness?: number
  edgeBias?: number
  contrast?: number
  cursorAngleStrength?: number
  cursorLight?: number
  clickBurstStrength?: number
  grain?: number
  theme?: "auto" | "light" | "dark"
  opacity?: number
  cursorInteraction?: boolean
  paused?: boolean
  dpr?: number
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

/** Animated gradient bars with chroma-blinds, rolling-blinds and shadow-bars lighting modes. */
export function GradientBars({
  mode = "bars",
  barCount = 8,
  gradientPower = 0.2,
  balance = 0.15,
  speed = 0.1,
  phaseSpread = 4,
  mirrorRepeat = 2,
  alternateDirection = 0,
  invertSpeed = 0.2,
  phaseRange = 2,
  curvePower = 1,
  easingMode = 0,
  vertical = true,
  color = "#fff",
  colors = ["#6366f1", "#ec4899", "#22d3ee"],
  backgroundColor = "#080a10",
  angle = 45,
  zoom = 0.85,
  lineSharpness = 0.55,
  edgeBias = 0.48,
  contrast = 1.2,
  cursorAngleStrength = 14,
  cursorLight = 0.42,
  clickBurstStrength = 0.85,
  grain = 0.04,
  theme = "auto",
  opacity = 1,
  cursorInteraction = false,
  paused = false,
  dpr = 2,
  width = "100%",
  height = "100%",
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  onClick,
  ...props
}: GradientBarsProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const pointer = React.useRef({ x: 0.5, y: 0.5, active: false })
  const bursts = React.useRef<Array<{ at: number; x: number }>>([])
  const clock = React.useRef(0)
  const drawRef = React.useRef<() => void>(() => {})

  React.useEffect(() => {
    const el = root.current
    const c = canvas.current
    const ctx = c?.getContext("2d")
    if (!el || !c || !ctx) return

    let w = 1
    let h = 1
    let t = 0
    let last = 0
    let frame = 0
    let visible = true
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    const light =
      theme === "light" || (theme === "auto" && matchMedia("(prefers-color-scheme: light)").matches && backgroundColor === "transparent")

    const draw = () => {
      clock.current = t
      ctx.clearRect(0, 0, w, h)
      if (backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor
        ctx.fillRect(0, 0, w, h)
      }

      const count = Math.max(1, Math.min(36, Math.round(barCount)))
      const ptr = pointer.current
      bursts.current = bursts.current.filter((b) => t - b.at < 1.8)
      const burstBoost = bursts.current.reduce((s, b) => s + Math.max(0, 1 - (t - b.at) / 1.8) * clickBurstStrength, 0)

      if (mode === "chroma-blinds") {
        const tiltDeg = angle + (cursorInteraction && ptr.active ? (ptr.x - 0.5) * cursorAngleStrength : 0)
        const rad = (tiltDeg * Math.PI) / 180
        const diag = Math.hypot(w, h) * 1.4
        const bandW = diag / (count * Math.max(0.35, zoom))
        ctx.save()
        ctx.translate(w / 2, h / 2)
        ctx.rotate(rad)
        ctx.globalCompositeOperation = light ? "multiply" : "screen"
        const bias = Math.max(0.1, Math.min(0.9, edgeBias))
        for (let i = -Math.ceil(count * 1.2); i <= Math.ceil(count * 1.2); i++) {
          const offset = ((t * speed * 120) % bandW + bandW) % bandW
          const x = i * bandW + offset - bandW
          const u = (i / Math.max(1, count) + 0.5 + t * speed * 0.12) % 1
          const pNorm = Math.abs(u)
          const cA = colors[Math.abs(i) % 3]
          const cB = colors[(Math.abs(i) + 1) % 3]
          const prox = cursorInteraction && ptr.active ? Math.max(0, 1 - Math.abs(ptr.x - ((x + diag / 2) / diag)) * 2.6) : 0
          const alpha = Math.max(0.05, Math.min(1, opacity * (0.28 * contrast + prox * cursorLight + burstBoost * 0.35) * (0.65 + 0.35 * Math.sin(pNorm * Math.PI * 2))))
          const g = ctx.createLinearGradient(x, 0, x + bandW, 0)
          const sharp = Math.max(0.08, Math.min(0.45, (1 - lineSharpness) * 0.45 + 0.08))
          g.addColorStop(0, "transparent")
          g.addColorStop(Math.max(0.02, bias - sharp), cA)
          g.addColorStop(Math.min(0.98, bias + sharp), cB)
          g.addColorStop(1, "transparent")
          ctx.globalAlpha = alpha
          ctx.fillStyle = g
          ctx.fillRect(x, -diag / 2, bandW + 1, diag)
        }
        ctx.restore()
      } else if (mode === "rolling-blinds") {
        const size = w / count
        ctx.save()
        for (let i = 0; i < count; i++) {
          const wave = Math.sin(t * speed * 3.2 - i * 0.48) * 0.5 + 0.5
          const sheen = Math.pow(wave, 1.35)
          const prox = cursorInteraction && ptr.active ? Math.max(0, 1 - Math.abs(ptr.x - (i + 0.5) / count) * 3.2) : 0
          const slatAlpha = Math.max(0.04, Math.min(0.95, opacity * (0.14 + sheen * 0.52 + prox * cursorLight)))
          const g = ctx.createLinearGradient(i * size, 0, (i + 1) * size, 0)
          g.addColorStop(0, "transparent")
          g.addColorStop(0.22, colors[0] || color)
          g.addColorStop(0.62, colors[1] || color)
          g.addColorStop(1, "transparent")
          ctx.globalAlpha = slatAlpha
          ctx.fillStyle = g
          ctx.fillRect(i * size, 0, size * (0.35 + sheen * 0.65) + 1, h)
        }
        ctx.restore()
      } else if (mode === "shadow-bars") {
        const size = w / count
        const bias = Math.max(0.1, Math.min(0.9, edgeBias))
        ctx.save()
        for (let i = 0; i < count; i++) {
          const drift = Math.sin(t * speed * 2.4 + i * 0.65) * 0.5 + 0.5
          const prox = cursorInteraction && ptr.active ? Math.max(0, 1 - Math.abs(ptr.x - (i + 0.5) / count) * 2.8) : 0
          const g = ctx.createLinearGradient(i * size, 0, (i + 1) * size, 0)
          g.addColorStop(0, backgroundColor === "transparent" ? "rgba(0,0,0,0.65)" : backgroundColor)
          g.addColorStop(Math.max(0.05, bias - 0.12), color)
          g.addColorStop(Math.min(0.95, bias + 0.12), colors[0] || color)
          g.addColorStop(1, backgroundColor === "transparent" ? "rgba(0,0,0,0.65)" : backgroundColor)
          ctx.globalAlpha = Math.max(0.08, Math.min(1, opacity * (0.22 + drift * 0.55 + prox * cursorLight * 0.5)))
          ctx.fillStyle = g
          ctx.fillRect(i * size, 0, size + 1, h)
        }
        ctx.restore()
      } else {
        const n = Math.max(1, Math.min(8, Math.round(mirrorRepeat)))
        const size = (vertical ? w : h) / count
        const extent = vertical ? h : w
        const ptrAxis = vertical ? ptr.y : ptr.x
        for (let i = 0; i < count; i++) {
          for (let j = 0; j < n; j++) {
            let phase = t * speed + i * phaseSpread + j * phaseRange + (cursorInteraction ? ptrAxis * (i % 2 ? -0.35 : 0.35) : 0)
            if (alternateDirection && i % 2) phase = -phase
            phase += Math.sin(t * invertSpeed + i * 0.4) * 0.5
            let p = (((phase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI * 2)
            if (easingMode === 0) p = Math.pow(p, Math.max(0.2, curvePower))
            else if (easingMode === 1) p = 1 - Math.pow(1 - p, Math.max(0.2, curvePower))
            else p = p < 0.5 ? 0.5 * Math.pow(2 * p, Math.max(0.2, curvePower)) : 1 - 0.5 * Math.pow(2 * (1 - p), Math.max(0.2, curvePower))
            const shift = (p - 0.5) * extent * 0.7
            const repeat = extent / n
            ctx.save()
            ctx.globalAlpha = Math.max(0, Math.min(1, opacity))
            if (vertical) ctx.translate(0, j * repeat)
            else ctx.translate(j * repeat, 0)
            const g = vertical ? ctx.createLinearGradient(0, shift, 0, shift + repeat) : ctx.createLinearGradient(shift, 0, shift + repeat, 0)
            const power = Math.max(0, Math.min(1, gradientPower))
            const bal = Math.max(0, Math.min(1, balance))
            g.addColorStop(0, backgroundColor)
            g.addColorStop(Math.max(0.01, Math.min(0.48, 0.5 - power * 0.45)), backgroundColor)
            g.addColorStop(Math.max(0.02, Math.min(0.98, 0.5 + bal * 0.35)), color)
            g.addColorStop(1, backgroundColor)
            ctx.fillStyle = g
            if (vertical) ctx.fillRect(i * size, 0, size + 1, repeat)
            else ctx.fillRect(0, i * size, repeat, size + 1)
            ctx.restore()
          }
        }
      }

      if (grain > 0 && mode !== "bars") {
        let seed = Math.floor(t * 24) + 13
        ctx.fillStyle = "#fff"
        ctx.globalAlpha = Math.min(0.09, grain * 0.12)
        for (let i = 0; i < Math.min(900, Math.floor(w * h * 0.00025)); i++) {
          seed = (seed * 16807) % 2147483647
          const gx = (seed / 2147483647) * w
          seed = (seed * 16807) % 2147483647
          ctx.fillRect(gx, (seed / 2147483647) * h, 1, 1)
        }
        ctx.globalAlpha = 1
      }
    }

    const resize = () => {
      const r = el.getBoundingClientRect()
      w = Math.max(1, r.width)
      h = Math.max(1, r.height)
      const ratio = Math.min(window.devicePixelRatio || 1, Math.max(1, dpr))
      c.width = Math.round(w * ratio)
      c.height = Math.round(h * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw()
    }
    drawRef.current = draw
    const tick = (now: number) => {
      if (last) t += Math.min(48, now - last) * 0.001
      last = now
      draw()
      frame = visible && !paused && !reduce.matches ? requestAnimationFrame(tick) : 0
    }
    const ro = new ResizeObserver(resize)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !paused && !reduce.matches && !frame) frame = requestAnimationFrame(tick)
      else if (!visible && frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    ro.observe(el)
    io.observe(el)
    resize()
    if (!paused && !reduce.matches) frame = requestAnimationFrame(tick)
    const motion = () => {
      if (reduce.matches && frame) {
        cancelAnimationFrame(frame)
        frame = 0
        draw()
      } else if (!reduce.matches && visible && !paused && !frame) frame = requestAnimationFrame(tick)
    }
    reduce.addEventListener("change", motion)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      io.disconnect()
      reduce.removeEventListener("change", motion)
      drawRef.current = () => {}
    }
  }, [
    mode,
    barCount,
    gradientPower,
    balance,
    speed,
    phaseSpread,
    mirrorRepeat,
    alternateDirection,
    invertSpeed,
    phaseRange,
    curvePower,
    easingMode,
    vertical,
    color,
    colors.join("|"),
    backgroundColor,
    angle,
    zoom,
    lineSharpness,
    edgeBias,
    contrast,
    cursorAngleStrength,
    cursorLight,
    clickBurstStrength,
    grain,
    theme,
    opacity,
    cursorInteraction,
    paused,
    dpr,
  ])

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    if (e.pointerType === "touch") return
    const r = e.currentTarget.getBoundingClientRect()
    pointer.current = { x: (e.clientX - r.left) / Math.max(1, r.width), y: (e.clientY - r.top) / Math.max(1, r.height), active: true }
    drawRef.current()
  }
  const leave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e)
    pointer.current.active = false
    drawRef.current()
  }
  const click = (e: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(e)
    if (cursorInteraction && mode === "chroma-blinds") {
      const r = e.currentTarget.getBoundingClientRect()
      bursts.current.push({ at: clock.current, x: (e.clientX - r.left) / Math.max(1, r.width) })
      drawRef.current()
    }
  }

  return (
    <div
      ref={root}
      className={["velocity-gradient-bars", className].filter(Boolean).join(" ")}
      onPointerMove={move}
      onPointerLeave={leave}
      onClick={click}
      style={{ position: "relative", display: "block", overflow: "hidden", width, height, minHeight: 220, opacity, ...style }}
      {...props}
    >
      <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <div style={{ position: "relative", zIndex: 1, display: "grid", placeItems: "center", minHeight: "inherit", pointerEvents: "none" }}>
        {children}
      </div>
    </div>
  )
}
