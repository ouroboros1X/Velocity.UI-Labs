"use client"

import * as React from "react"

export interface RubberFluidHandle {
  /** Send a wave from normalized coordinates. */
  poke: (x?: number, y?: number, strength?: number) => void
  /** Replay the settling introduction. */
  replay: () => void
}

export interface RubberFluidProps extends React.HTMLAttributes<HTMLDivElement> {
  material?: "rubber" | "satin"
  angle?: number
  detail?: number
  highlight?: number
  flow?: number
  swell?: number
  swellRadius?: number
  seed?: number
  clickRipples?: boolean
  colors?: readonly [string, string]
  backgroundColor?: string
  speed?: number
  scale?: number
  foldDepth?: number
  gloss?: number
  sheen?: number
  roughness?: number
  lightAngle?: number
  contrast?: number
  waveStrength?: number
  iterations?: number
  rotationRate?: number
  warpPower?: number
  seedFactor?: number
  opacity?: number
  interactive?: boolean
  intro?: boolean
  paused?: boolean
  dpr?: number
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

type Impulse = { x: number; y: number; strength: number; started: number }

/** Glossy folded rubber ribbons with slow drift, hover tension and click waves. */
export const RubberFluid = React.forwardRef<RubberFluidHandle, RubberFluidProps>(function RubberFluid({
  material = "rubber", angle = 0, detail = .5, highlight = 1, flow = 1, swell = .45, swellRadius = .22, seed = 0, clickRipples = true,
  colors = ["#9d0fd9", "#ff12ff"], backgroundColor = "transparent", speed = 1, scale = 1,
  foldDepth = 1, gloss = .2, sheen = .12, roughness = .4, lightAngle = 135, contrast = 5,
  waveStrength = 1, iterations = 10, rotationRate = 2, warpPower = 1.5, seedFactor = 1,
  opacity = 1, interactive = true, intro = true, paused = false, dpr = 2,
  width = "100%", height = "100%", className, style, children,
  onPointerMove, onPointerLeave, onPointerDown, ...props
}: RubberFluidProps, ref: React.ForwardedRef<RubberFluidHandle>) {
  const root = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const pointer = React.useRef({ x: 0, y: 0, active: false })
  const impulses = React.useRef<Impulse[]>([])
  const redraw = React.useRef<() => void>(() => {})
  const replayAt = React.useRef<number | null>(null)

  React.useImperativeHandle(ref, () => ({
    poke: (x = .5, y = .5, strength = waveStrength) => {
      impulses.current.push({ x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)), strength, started: performance.now() }); if (impulses.current.length > 16) impulses.current.shift()
      redraw.current()
    },
    replay: () => { replayAt.current = performance.now(); redraw.current() },
  }), [waveStrength])

  React.useEffect(() => {
    const host = root.current, surface = canvas.current, ctx = surface?.getContext("2d", { alpha: backgroundColor === "transparent" })
    if (!host || !surface || !ctx) return
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let w = 1, h = 1, time = 0, previous = 0, frame = 0, visible = true, started = performance.now()
    const maxLayers = Math.max(2, Math.min(24, Math.round(iterations)))
    const satin = material === "satin"
    const light = backgroundColor === "transparent" && window.matchMedia("(prefers-color-scheme: light)").matches
    const bg = backgroundColor === "transparent" ? (light ? "#f7f5fb" : "#090710") : backgroundColor
    const low = colors[0], high = colors[1]
    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h)
      if (backgroundColor !== "transparent") { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h) }
      const introProgress = !intro ? 1 : Math.min(1, Math.max(0, (now - (replayAt.current ?? started)) / 1100))
      const ptr = pointer.current
      const hover = interactive && ptr.active ? 1 : 0
      const angle = lightAngle * Math.PI / 180
      const spread = Math.max(.1, Math.min(5, scale))
      const folds = Math.max(3, Math.min(40, Math.round(7 + maxLayers * 2.2)))
      impulses.current = impulses.current.filter(item => now - item.started < 3200)
      ctx.save(); ctx.globalCompositeOperation = light ? "multiply" : "screen"; ctx.lineCap = "round"; ctx.lineJoin = "round"
      for (let layer = 0; layer < maxLayers; layer++) {
        const phase = time * speed * flow * .001 + layer * rotationRate * .47 + seed * .83
        const frequency = (1.4 + layer * .37) * Math.max(.2, seedFactor) * (satin ? 1.12 : 1)
        const center = h * (.25 + .5 * (layer / Math.max(1, maxLayers - 1)))
        const baseAmp = h * (.045 + .105 * foldDepth) * spread / Math.sqrt(maxLayers) * introProgress
        const localHover = hover ? Math.exp(-Math.hypot(ptr.x - w * .5, ptr.y - center) / Math.max(35, h * .55)) : 0
        ctx.save()
        if (angle !== 0 || satin) { ctx.translate(w / 2, h / 2); ctx.rotate((angle + (satin ? 90 : 0)) * Math.PI / 180); ctx.translate(-w / 2, -h / 2) }
        ctx.beginPath()
        for (let i = 0; i <= 220; i++) {
          const x = (i / 220) * w
          const normalizedX = x / Math.max(1, w)
          let wave = Math.sin(normalizedX * Math.PI * 2 * frequency + phase) * baseAmp
          wave += Math.sin(normalizedX * Math.PI * 2 * frequency * 1.9 - phase * .64 + seedFactor * 4) * baseAmp * .28 * warpPower
          wave += Math.sin(normalizedX * Math.PI * (5 + detail * 5) + phase * 1.7 + seed) * baseAmp * detail * .12
          if (ptr.active && interactive) {
            const local = Math.exp(-Math.pow((x - ptr.x) / Math.max(24, h * swellRadius), 2) - Math.pow((center - ptr.y) / Math.max(24, h * swellRadius), 2))
            wave += Math.sin(phase * 2 + layer) * local * swell * h * .12
          }
          for (const impulse of impulses.current) {
            const age = Math.max(0, (now - impulse.started) / 1000)
            const distance = Math.hypot(x - impulse.x * w, center - impulse.y * h)
            const envelope = Math.exp(-age * 1.4) * Math.exp(-Math.pow((distance - age * h * .55) / Math.max(8, h * .055), 2))
            wave += Math.sin(age * 13) * envelope * impulse.strength * h * .035
          }
          if (hover) wave *= 1 + localHover * .38
          const y = center + wave
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y)
        }
        const gradient = ctx.createLinearGradient(Math.cos(angle) * w * .5, Math.sin(angle) * h * .5, w - Math.cos(angle) * w * .5, h - Math.sin(angle) * h * .5)
        gradient.addColorStop(0, light ? high : bg)
        gradient.addColorStop(Math.max(.03, Math.min(.48, .22 + roughness * .2)), low)
        gradient.addColorStop(.5, high)
        gradient.addColorStop(Math.max(.52, Math.min(.97, .78 - roughness * .2)), low)
        gradient.addColorStop(1, light ? high : bg)
        ctx.strokeStyle = gradient
        ctx.globalAlpha = Math.max(.08, Math.min(1, opacity * (.42 + contrast * .08)))
        ctx.lineWidth = Math.max(2, h * (.045 + .045 * foldDepth) / Math.sqrt(maxLayers))
        ctx.shadowColor = high
        ctx.shadowBlur = Math.max(0, gloss * h * .14 + localHover * sheen * h * .25)
        ctx.stroke()
        ctx.shadowBlur = Math.max(0, sheen * h * .08)
        ctx.globalAlpha *= Math.max(0, Math.min(.8, gloss + sheen + localHover * .25))
        ctx.lineWidth = Math.max(1, h * .008 * (1 + foldDepth))
        ctx.strokeStyle = high
        ctx.globalAlpha *= Math.max(0, Math.min(1, highlight))
        ctx.stroke()
        if (satin && detail > 0) {
          ctx.globalAlpha *= Math.min(.35, detail * .2)
          ctx.lineWidth = Math.max(.7, h * .003 * detail)
          ctx.strokeStyle = low
          ctx.stroke()
        }
        ctx.restore()
      }
      ctx.restore()
      if (introProgress >= 1) replayAt.current = null
    }
    const resize = () => {
      const rect = host.getBoundingClientRect(); w = Math.max(1, rect.width); h = Math.max(1, rect.height)
      const ratio = Math.min(3, window.devicePixelRatio || 1, Math.max(1, dpr)); surface.width = Math.round(w * ratio); surface.height = Math.round(h * ratio); ctx.setTransform(ratio, 0, 0, ratio, 0, 0); draw(performance.now())
    }
    redraw.current = () => draw(performance.now())
    const tick = (now: number) => { if (previous) time += Math.min(48, now - previous); previous = now; draw(now); frame = visible && !paused && !motion.matches ? requestAnimationFrame(tick) : 0 }
    const ro = new ResizeObserver(resize), io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && !paused && !motion.matches && !frame) frame = requestAnimationFrame(tick); else if (!visible && frame) { cancelAnimationFrame(frame); frame = 0 } })
    ro.observe(host); io.observe(host); resize(); if (!paused && !motion.matches) frame = requestAnimationFrame(tick)
    const change = () => { if (motion.matches && frame) { cancelAnimationFrame(frame); frame = 0; draw(performance.now()) } else if (!motion.matches && visible && !paused && !frame) frame = requestAnimationFrame(tick) }
    motion.addEventListener("change", change)
    return () => { if (frame) cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); motion.removeEventListener("change", change); redraw.current = () => {} }
  }, [material, angle, detail, highlight, flow, swell, swellRadius, seed, clickRipples, colors[0], colors[1], backgroundColor, speed, scale, foldDepth, gloss, sheen, roughness, lightAngle, contrast, waveStrength, iterations, rotationRate, warpPower, seedFactor, opacity, interactive, intro, paused, dpr])

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    if (event.pointerType === "touch") return
    const rect = event.currentTarget.getBoundingClientRect(); pointer.current = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: true }; redraw.current()
  }
  const leave = (event: React.PointerEvent<HTMLDivElement>) => { onPointerLeave?.(event); pointer.current.active = false; redraw.current() }
  const down = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event)
    if (!interactive || !clickRipples || event.target instanceof HTMLElement && event.target.closest("a,button,input,textarea,select")) return
    const rect = event.currentTarget.getBoundingClientRect(); impulses.current.push({ x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height, strength: waveStrength, started: performance.now() }); if (impulses.current.length > 16) impulses.current.shift(); redraw.current()
  }
  return <div ref={root} className={["velocity-rubber-fluid", className].filter(Boolean).join(" ")} onPointerMove={move} onPointerLeave={leave} onPointerDown={down} style={{ position: "relative", display: "block", overflow: "hidden", width, height, minHeight: 240, touchAction: "pan-y", ...style }} {...props}>
    <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
    <div style={{ position: "relative", zIndex: 1, display: "grid", placeItems: "center", minHeight: "inherit", pointerEvents: "none" }}>{children}</div>
  </div>
})
