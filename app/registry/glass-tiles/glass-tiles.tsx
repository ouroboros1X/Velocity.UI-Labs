"use client"

import * as React from "react"

export interface GlassTilesProps extends React.HTMLAttributes<HTMLDivElement> {
  theme?: "auto" | "light" | "dark"
  colorA?: string
  colorB?: string
  backgroundColor?: string
  tileDensity?: number
  rippleLayers?: number
  warpStrength?: number
  bandSharpness?: number
  chromaticSpread?: number
  cornerRadius?: number
  seamWidth?: number
  speed?: number
  grain?: number
  cursorLight?: number
  opacity?: number
  dpr?: number
  cursorInteraction?: boolean
  paused?: boolean
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

/** A canvas field of rounded glass tiles with traveling spectral folds and pointer-focused light. */
export function GlassTiles({
  theme = "auto", colorA, colorB, backgroundColor, tileDensity = 4, rippleLayers = 6,
  warpStrength = .33, bandSharpness = 3, chromaticSpread = 0, cornerRadius = .07,
  seamWidth = .012, speed = .34, grain = .04, cursorLight = .35, opacity = 1,
  dpr = 2, cursorInteraction = true, paused = false, width = "100%", height = "100%",
  className, style, children, onPointerMove, onPointerLeave, ...props
}: GlassTilesProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const pointer = React.useRef({ x: .5, y: .5, active: false })
  const settings = React.useRef({ tileDensity, rippleLayers, warpStrength, bandSharpness, chromaticSpread, cornerRadius, seamWidth, speed, grain, cursorLight, dpr, cursorInteraction, paused, theme, colorA, colorB, backgroundColor })
  settings.current = { tileDensity, rippleLayers, warpStrength, bandSharpness, chromaticSpread, cornerRadius, seamWidth, speed, grain, cursorLight, dpr, cursorInteraction, paused, theme, colorA, colorB, backgroundColor }

  React.useEffect(() => {
    const canvas = canvasRef.current
    const root = rootRef.current
    const context = canvas?.getContext("2d", { alpha: true })
    if (!canvas || !root || !context) return
    let widthPx = 1, heightPx = 1, frame = 0, last = 0, elapsed = 0, visible = true
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const resize = new ResizeObserver(([entry]) => {
      widthPx = Math.max(1, entry.contentRect.width)
      heightPx = Math.max(1, entry.contentRect.height)
      const ratio = Math.min(3, Math.max(1, settings.current.dpr), window.devicePixelRatio || 1)
      canvas.width = Math.round(widthPx * ratio); canvas.height = Math.round(heightPx * ratio)
      canvas.style.width = `${widthPx}px`; canvas.style.height = `${heightPx}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    })
    resize.observe(root)
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) frame = requestAnimationFrame(draw); else cancelAnimationFrame(frame) })
    visibility.observe(root)
    const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
    const draw = (now: number) => {
      frame = 0
      const opts = settings.current
      if (!visible) return
      if (!opts.paused && !reduced.matches) elapsed += Math.min(40, now - (last || now)) * opts.speed * .00055
      last = now
      context.clearRect(0, 0, widthPx, heightPx)
      const ratio = widthPx / heightPx
      const rows = clamp(Math.round(opts.tileDensity * heightPx / 360), 2, 18)
      const cols = clamp(Math.round(rows * ratio), 2, 32)
      const cellW = widthPx / cols, cellH = heightPx / rows
      const size = Math.min(cellW, cellH), radius = size * clamp(opts.cornerRadius, 0, .35)
      const gap = size * clamp(opts.seamWidth, 0, .12)
      const dark = opts.theme === "dark" || opts.theme === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches
      const a = opts.colorA || (dark ? "#433b9b" : "#5347c5")
      const b = opts.colorB || (dark ? "#e44ed2" : "#c249bd")
      const bg = opts.backgroundColor || (dark ? "#0c0d13" : "#f5f4fb")
      context.globalAlpha = clamp(opacity, 0, 1)
      context.fillStyle = bg
      context.fillRect(0, 0, widthPx, heightPx)
      const phase = elapsed
      for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
        const x = col * cellW + gap / 2, y = row * cellH + gap / 2, w = cellW - gap, h = cellH - gap
        const cx = x + w / 2, cy = y + h / 2
        const wave = Math.sin((col * .73 + row * .41) * Math.max(1, opts.rippleLayers) / 5 - phase * 7 + Math.sin(row * .7 + phase) * opts.warpStrength * 2)
        const crest = clamp(.5 + wave * .42, .02, .98)
        context.save()
        context.beginPath(); context.roundRect(x, y, w, h, radius); context.clip()
        const gradient = context.createLinearGradient(x, y + h * .2, x + w, y + h * .8)
        const sharp = clamp(opts.bandSharpness, .25, 8)
        const band = 1 / (3 + sharp)
        gradient.addColorStop(0, dark ? "#10121d" : "#e7e5f2")
        gradient.addColorStop(clamp(crest - band * 1.6, .01, .97), a)
        gradient.addColorStop(clamp(crest - band * .5, .02, .98), b)
        gradient.addColorStop(clamp(crest, .03, .99), dark ? "rgba(255,255,255,.94)" : "rgba(255,255,255,.96)")
        gradient.addColorStop(clamp(crest + band * .38, .04, 1), b)
        gradient.addColorStop(1, a)
        context.fillStyle = gradient; context.fillRect(x, y, w, h)
        const shade = context.createLinearGradient(x, y, x + w, y + h)
        shade.addColorStop(0, "rgba(255,255,255,.5)"); shade.addColorStop(.34, "rgba(255,255,255,.04)"); shade.addColorStop(.72, "rgba(0,0,0,.12)"); shade.addColorStop(1, "rgba(0,0,0,.32)")
        context.fillStyle = shade; context.fillRect(x, y, w, h)
        if (opts.chromaticSpread > 0) {
          const shift = clamp(opts.chromaticSpread, 0, .08) * size
          context.globalCompositeOperation = "screen"
          context.fillStyle = "rgba(255,65,150,.2)"; context.fillRect(x - shift, y, shift * .7, h)
          context.fillStyle = "rgba(65,220,255,.22)"; context.fillRect(x + w - shift * .7, y, shift * .7, h)
          context.globalCompositeOperation = "source-over"
        }
        const px = pointer.current.x * widthPx, py = pointer.current.y * heightPx
        const distance = Math.hypot((cx - px) / Math.max(1, widthPx), (cy - py) / Math.max(1, heightPx))
        const focus = pointer.current.active && opts.cursorInteraction ? Math.max(0, 1 - distance * 3.4) * opts.cursorLight : 0
        if (focus > .005) {
          const light = context.createRadialGradient(px - x, py - y, 0, px - x, py - y, size * 1.8)
          light.addColorStop(0, `rgba(255,255,255,${clamp(focus * .72, 0, .8)})`); light.addColorStop(.45, `rgba(188,220,255,${clamp(focus * .24, 0, .35)})`); light.addColorStop(1, "rgba(255,255,255,0)")
          context.fillStyle = light; context.fillRect(x, y, w, h)
        }
        context.strokeStyle = dark ? "rgba(255,255,255,.2)" : "rgba(255,255,255,.72)"
        context.lineWidth = Math.max(.5, size * .009); context.stroke()
        context.restore()
      }
      if (opts.grain > 0) {
        // A restrained deterministic grain keeps the texture stable between frames.
        const step = Math.max(4, Math.round(10 / Math.max(.25, opts.grain)))
        context.fillStyle = dark ? `rgba(255,255,255,${clamp(opts.grain, 0, .2) * .16})` : `rgba(18,15,42,${clamp(opts.grain, 0, .2) * .12})`
        for (let y = 2; y < heightPx; y += step) for (let x = (y % (step * 2)); x < widthPx; x += step * 2) context.fillRect(x, y, 1, 1)
      }
      context.globalAlpha = 1
      if (!opts.paused && !reduced.matches) frame = requestAnimationFrame(draw)
    }
    const start = () => { if (!frame && visible && !settings.current.paused && !reduced.matches) frame = requestAnimationFrame(draw); else if (!frame && visible) draw(performance.now()) }
    const motionChange = () => { cancelAnimationFrame(frame); frame = 0; start() }
    reduced.addEventListener("change", motionChange)
    frame = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(frame); resize.disconnect(); visibility.disconnect(); reduced.removeEventListener("change", motionChange) }
  }, [opacity, paused, theme, colorA, colorB, backgroundColor, tileDensity, rippleLayers, warpStrength, bandSharpness, chromaticSpread, cornerRadius, seamWidth, speed, grain, cursorLight, dpr, cursorInteraction])

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    if (event.pointerType === "touch") return
    const rect = event.currentTarget.getBoundingClientRect()
    pointer.current = { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height, active: true }
  }
  const leave = (event: React.PointerEvent<HTMLDivElement>) => { onPointerLeave?.(event); pointer.current.active = false }
  return <div ref={rootRef} className={className} onPointerMove={move} onPointerLeave={leave} style={{ position: "relative", display: "block", width, height, minHeight: 240, overflow: "hidden", isolation: "isolate", background: backgroundColor || (theme === "light" ? "#f5f4fb" : "#0c0d13"), ...style }} {...props}>
    <canvas ref={canvasRef} aria-hidden="true" style={{ position: "absolute", inset: 0, display: "block", width: "100%", height: "100%" }} />
    {children && <div style={{ position: "relative", zIndex: 1, display: "grid", placeItems: "center", width: "100%", height: "100%", minHeight: "inherit", pointerEvents: "auto" }}>{children}</div>}
  </div>
}
