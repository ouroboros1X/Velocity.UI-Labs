"use client"

import * as React from "react"

export interface OrbitalTypeProps extends React.HTMLAttributes<HTMLDivElement> {
  text?: string
  layout?: "bands" | "scatter"
  bands?: number
  color?: string
  accentColor?: string
  backOpacity?: number
  tilt?: number
  interactive?: boolean
  paused?: boolean
}

/** Explore text arranged on lightweight CSS latitude bands or a glyph globe. */
export function OrbitalType({
  text = "IDEAS IN ORBIT ·",
  layout = "bands",
  bands = 9,
  color = "currentColor",
  accentColor = "#f97316",
  backOpacity = .24,
  tilt = 22,
  interactive = true,
  paused = false,
  className,
  style,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerLeave,
  ...props
}: OrbitalTypeProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<{ x: number; y: number; angleX: number; angleY: number } | null>(null)
  const frame = React.useRef<number | null>(null)
  const ringCount = Math.max(3, Math.min(18, Math.floor(bands)))
  const pointCount = Math.min(100, Math.max(24, ringCount * 8))
  const phrase = text.trim() || "ORBIT"
  const fullText = `${phrase} ${phrase} ${phrase}`

  React.useEffect(() => () => { if (frame.current !== null) cancelAnimationFrame(frame.current) }, [])
  const setAngles = (x: number, y: number) => {
    if (frame.current !== null) cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      root.current?.style.setProperty("--orbit-x", `${x}deg`)
      root.current?.style.setProperty("--orbit-y", `${y}deg`)
    })
  }
  const handleDown = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event)
    if (!interactive || event.pointerType === "touch" || event.defaultPrevented) return
    const angleX = Number(root.current?.style.getPropertyValue("--orbit-x").replace("deg", "")) || 0
    const angleY = Number(root.current?.style.getPropertyValue("--orbit-y").replace("deg", "")) || tilt
    drag.current = { x: event.clientX, y: event.clientY, angleX, angleY }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    if (!interactive || event.pointerType === "touch" || !drag.current || event.defaultPrevented) return
    const d = drag.current
    setAngles(d.angleX + (event.clientX - d.x) * .65, Math.max(-65, Math.min(65, d.angleY - (event.clientY - d.y) * .45)))
  }
  const handleUp = (event: React.PointerEvent<HTMLDivElement>) => { onPointerUp?.(event); drag.current = null }
  const handleLeave = (event: React.PointerEvent<HTMLDivElement>) => { onPointerLeave?.(event); drag.current = null }

  const scatter = Array.from({ length: pointCount }, (_, index) => {
    const phi = Math.acos(1 - 2 * (index + .5) / pointCount)
    const theta = Math.PI * (1 + Math.sqrt(5)) * index
    const x = Math.sin(phi) * Math.cos(theta)
    const y = Math.cos(phi)
    const z = Math.sin(phi) * Math.sin(theta)
    const glyph = fullText[index % fullText.length]
    return <span key={index} className="velocity-orbital-type__glyph" style={{ left: `${50 + x * 44}%`, top: `${50 + y * 44}%`, transform: `translate(-50%,-50%) translateZ(${z * 42}px)`, opacity: .28 + (z + 1) * .36, color: z < -.1 ? accentColor : color }}>{glyph}</span>
  })

  return <div ref={root} className={["velocity-orbital-type", paused ? "is-paused" : "", interactive ? "is-interactive" : "", className].filter(Boolean).join(" ")} aria-label={fullText} role="img"
    onPointerDown={handleDown} onPointerMove={handleMove} onPointerUp={handleUp} onPointerCancel={handleUp} onPointerLeave={handleLeave}
    style={{ "--orbit-y": `${tilt}deg`, "--orbit-back": Math.max(0, Math.min(1, backOpacity)), "--orbit-accent": accentColor, ...style } as React.CSSProperties} {...props}>
    <div className="velocity-orbital-type__sphere" aria-hidden="true">
      <div className="velocity-orbital-type__globe" />
      {layout === "scatter" ? scatter : Array.from({ length: ringCount }, (_, index) => {
        const angle = (index / ringCount) * 180 - 90
        const opacity = .45 + .55 * Math.cos(angle * Math.PI / 180)
        return <div key={index} className="velocity-orbital-type__ring" style={{ transform: `translate(-50%,-50%) rotateX(${angle}deg) rotateY(${(index % 2 ? 1 : -1) * 8}deg)`, opacity }}>
          <span className="velocity-orbital-type__ring-text" style={{ color: index % 3 === 0 ? accentColor : color }}>{fullText}</span>
        </div>
      })}
    </div>
    <style>{`.velocity-orbital-type{--orbit-x:0deg;position:relative;display:grid;place-items:center;width:min(100%,420px);aspect-ratio:1;margin-inline:auto;perspective:900px;touch-action:pan-y}.velocity-orbital-type__sphere{position:relative;width:78%;aspect-ratio:1;border-radius:50%;transform-style:preserve-3d;transform:rotateX(var(--orbit-y)) rotateY(var(--orbit-x));transition:transform .2s ease-out;animation:velocity-orbital-idle 30s linear infinite alternate}.velocity-orbital-type.is-paused .velocity-orbital-type__sphere{animation-play-state:paused}.velocity-orbital-type.is-interactive{cursor:grab}.velocity-orbital-type.is-interactive:active{cursor:grabbing}.velocity-orbital-type__globe{position:absolute;inset:10%;border-radius:50%;background:radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--orbit-accent) 24%,transparent),transparent 56%),radial-gradient(circle at 50% 50%,transparent 48%,color-mix(in srgb,var(--orbit-accent) 16%,transparent));box-shadow:inset -22px -8px 48px rgba(0,0,0,.2);opacity:.75}.velocity-orbital-type__ring{position:absolute;left:50%;top:50%;width:100%;height:35%;border:1px solid color-mix(in srgb,var(--orbit-accent) 38%,currentColor);border-radius:50%;transform-style:preserve-3d;display:grid;place-items:center;overflow:hidden}.velocity-orbital-type__ring-text{max-width:100%;overflow:hidden;white-space:nowrap;font-size:clamp(7px,2vw,12px);letter-spacing:.17em;text-transform:uppercase;text-shadow:0 1px 12px color-mix(in srgb,var(--orbit-accent) 34%,transparent)}.velocity-orbital-type__glyph{position:absolute;font:600 10px/1 ui-monospace,monospace;white-space:pre;backface-visibility:hidden}.velocity-orbital-type__sphere:has(.velocity-orbital-type__glyph){width:90%}@keyframes velocity-orbital-idle{to{transform:rotateX(calc(var(--orbit-y) + 5deg)) rotateY(calc(var(--orbit-x) + 18deg))}}@media(prefers-reduced-motion:reduce){.velocity-orbital-type__sphere{animation:none!important;transition:none!important}}`}</style>
  </div>
}
