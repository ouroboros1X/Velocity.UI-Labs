"use client"

import * as React from "react"

export type OrbitCircleItem = string | { src: string; alt?: string; label?: string }
export interface OrbitingCirclesProps extends React.HTMLAttributes<HTMLDivElement> {
  rows: OrbitCircleItem[][]; circleSize?: number; baseRadius?: number; orbitGap?: number; staggerScaleFactor?: number; borderWidth?: number
  rotationDuration?: number; rowDelay?: number; direction?: "clockwise" | "counterclockwise"; alternateDirection?: boolean
  fadeMode?: "in" | "out" | "none"; fadeBlur?: boolean; fadeOpacity?: number; blurAmount?: number; showPaths?: boolean; pathWidth?: number; pathDash?: number
  magnify?: number; pauseOnHover?: boolean; draggable?: boolean; inertia?: number; showLabels?: boolean; paused?: boolean; animate?: boolean
  animationDuration?: number; animationStagger?: number; pathColor?: string; borderColor?: string
}

/** Multiple image rings orbit a shared center; each ring can be dragged independently. */
export function OrbitingCircles({
  rows, circleSize = 58, baseRadius = 100, orbitGap = 78, staggerScaleFactor = 0, borderWidth = 2, rotationDuration = 24, rowDelay = .7,
  direction = "clockwise", alternateDirection = true, fadeMode = "none", fadeBlur = false, fadeOpacity = .5, blurAmount = 3, showPaths = true,
  pathWidth = 1, pathDash = 0, magnify = .18, pauseOnHover = true, draggable = true, inertia = .9, showLabels = true, paused = false, animate = true,
  animationDuration = .6, animationStagger = .12, pathColor = "currentColor", borderColor = "currentColor", className, style,
  onPointerDown, onPointerMove, onPointerUp, ...props
}: OrbitingCirclesProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const stage = React.useRef<HTMLDivElement>(null)
  const ringAngles = React.useRef<number[]>([])
  const velocity = React.useRef<number[]>([])
  const frame = React.useRef(0)
  const tickRef = React.useRef<(now: number) => void>(() => {})
  const last = React.useRef(0)
  const hover = React.useRef(false)
  const reduced = React.useRef(false)
  const drag = React.useRef<{ ring: number; lastAngle: number; lastTime: number; moved: boolean } | null>(null)
  const [ready, setReady] = React.useState(false)
  const safeRows = rows.filter(row => row.length > 0)
  const maxRadius = Math.max(20, baseRadius) + Math.max(0, safeRows.length - 1) * Math.max(20, orbitGap)
  const stageSize = maxRadius * 2 + Math.max(80, circleSize) * 1.6
  const scale = Math.min(1, 680 / stageSize)
  const scaledStage = stageSize * scale
  if (ringAngles.current.length !== safeRows.length) { ringAngles.current = Array.from({ length: safeRows.length }, (_, i) => ringAngles.current[i] ?? 0); velocity.current = Array.from({ length: safeRows.length }, (_, i) => velocity.current[i] ?? 0) }
  const schedule = React.useCallback(() => { if (!frame.current) frame.current = requestAnimationFrame(now => tickRef.current(now)) }, [])
  const tick = React.useCallback((now: number) => {
    frame.current = 0
    const delta = Math.min(40, now - (last.current || now)); last.current = now
    const shouldMove = ready && !paused && !reduced.current && !(pauseOnHover && hover.current)
    const nodes = stage.current?.querySelectorAll<HTMLElement>("[data-orbit-ring]")
    if (nodes) nodes.forEach((node, index) => {
      const sign = (direction === "clockwise" ? 1 : -1) * (alternateDirection && index % 2 ? -1 : 1)
      if (shouldMove && !drag.current) ringAngles.current[index] += sign * (360 / Math.max(.5, rotationDuration + index * rowDelay)) * delta / 1000
      if (!drag.current || drag.current.ring !== index) { ringAngles.current[index] += velocity.current[index] * delta; velocity.current[index] *= Math.pow(Math.max(.01, Math.min(.999, inertia)), delta / 16.67) }
      node.style.setProperty("--ring-rotation", `${ringAngles.current[index]}deg`)
      node.querySelectorAll<HTMLElement>(".velocity-orbit-circles__image").forEach(image => image.style.setProperty("--ring-counter-rotation", `${-ringAngles.current[index]}deg`))
    })
    if (shouldMove || velocity.current.some(value => Math.abs(value) > .003) || drag.current) frame.current = requestAnimationFrame(tick)
  }, [ready, paused, pauseOnHover, direction, alternateDirection, rotationDuration, rowDelay, inertia])
  tickRef.current = tick
  React.useEffect(() => { const media = window.matchMedia("(prefers-reduced-motion: reduce)"), sync = () => { reduced.current = media.matches; if (media.matches) cancelAnimationFrame(frame.current); else schedule() }; sync(); media.addEventListener("change", sync); setReady(true); return () => { media.removeEventListener("change", sync); cancelAnimationFrame(frame.current) } }, [schedule])
  React.useEffect(() => { schedule() }, [schedule, ready, paused, pauseOnHover, direction, alternateDirection, rotationDuration, rowDelay, inertia])
  const pointerAngle = (event: React.PointerEvent<HTMLDivElement>) => { const rect = stage.current?.getBoundingClientRect(); if (!rect) return 0; return Math.atan2(event.clientY - rect.top - rect.height / 2, event.clientX - rect.left - rect.width / 2) * 180 / Math.PI }
  const down = (event: React.PointerEvent<HTMLDivElement>) => { onPointerDown?.(event); if (!draggable || event.button !== 0) return; const ring = (event.target as HTMLElement).closest<HTMLElement>("[data-orbit-ring]"); if (!ring) return; const index = Number(ring.dataset.orbitRing), angle = pointerAngle(event); drag.current = { ring: index, lastAngle: angle, lastTime: performance.now(), moved: false }; velocity.current[index] = 0; event.currentTarget.setPointerCapture(event.pointerId); schedule() }
  const move = (event: React.PointerEvent<HTMLDivElement>) => { onPointerMove?.(event); const current = drag.current; if (!current) return; const angle = pointerAngle(event), delta = ((angle - current.lastAngle + 540) % 360) - 180, now = performance.now(), elapsed = Math.max(1, now - current.lastTime); current.moved ||= Math.abs(delta) > 1; ringAngles.current[current.ring] += delta; velocity.current[current.ring] = delta / elapsed * Math.max(0, Math.min(2, inertia)); current.lastAngle = angle; current.lastTime = now; schedule() }
  const up = (event: React.PointerEvent<HTMLDivElement>) => { onPointerUp?.(event); if (drag.current) drag.current = null; schedule() }
  const setHover = (value: boolean) => { hover.current = value; if (!value) schedule() }
  return <div {...props} ref={root} className={`velocity-orbit-circles ${className ?? ""}`} style={{ "--orbit-stage": `${scaledStage}px`, "--orbit-path": pathColor, "--orbit-border": borderColor, "--orbit-path-width": `${Math.max(0, pathWidth)}px`, "--orbit-border-width": `${Math.max(0, borderWidth)}px`, "--orbit-duration": `${Math.max(.1, animationDuration)}s`, "--orbit-stagger": `${Math.max(0, animationStagger)}s`, "--orbit-mag": String(1 + Math.max(0, magnify)), ...style } as React.CSSProperties} role="group" aria-label={props["aria-label"] ?? "Orbiting images"} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
    <div ref={stage} className={`velocity-orbit-circles__stage ${animate ? "has-entrance" : ""}`}>
      {safeRows.map((row, ringIndex) => {
        const radius = (Math.max(20, baseRadius) + ringIndex * Math.max(20, orbitGap)) * scale
        const size = Math.max(16, circleSize * (1 + staggerScaleFactor * ringIndex)) * scale
        const fadeDistance = safeRows.length <= 1 ? 0 : (fadeMode === "out" ? ringIndex / (safeRows.length - 1) : fadeMode === "in" ? (safeRows.length - 1 - ringIndex) / (safeRows.length - 1) : 0)
        return <div key={ringIndex} data-orbit-ring={ringIndex} className="velocity-orbit-circles__ring" style={{ width: radius * 2, height: radius * 2, "--ring-index": ringIndex, "--ring-fade": 1 - Math.max(0, Math.min(1, fadeOpacity)) * fadeDistance, "--ring-blur": `${fadeBlur ? Math.max(0, blurAmount) * fadeDistance : 0}px`, "--ring-dash": pathDash > 0 ? "dashed" : "solid" } as React.CSSProperties}>
          {showPaths && <div className="velocity-orbit-circles__path" aria-hidden="true" />}
          {row.map((raw, index) => { const item = typeof raw === "string" ? { src: raw, alt: `Image ${ringIndex + 1}.${index + 1}` } : { src: raw.src, alt: raw.alt ?? `Image ${ringIndex + 1}.${index + 1}`, label: raw.label }; const angle = index / row.length * Math.PI * 2 - Math.PI / 2, x = Math.cos(angle) * radius, y = Math.sin(angle) * radius; return <button key={`${item.src}-${index}`} type="button" className="velocity-orbit-circles__image" aria-label={item.label ? `${item.alt}, ${item.label}` : item.alt} style={{ width: size, height: size, left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, "--ring-counter-rotation": "0deg" } as React.CSSProperties}><span className="velocity-orbit-circles__photo"><img src={item.src} alt="" draggable={false} /></span>{showLabels && item.label && <span className="velocity-orbit-circles__label">{item.label}</span>}</button> })}
        </div>
      })}
    </div>
    <style>{`.velocity-orbit-circles{display:grid;width:100%;min-height:min(78vw,680px);place-items:center;overflow:hidden;color:inherit;touch-action:pan-y}.velocity-orbit-circles__stage{position:relative;width:min(100%,var(--orbit-stage));aspect-ratio:1;transform-style:preserve-3d}.velocity-orbit-circles__ring{position:absolute;top:50%;left:50%;border-radius:50%;transform:translate(-50%,-50%) rotate(var(--ring-rotation,0deg));transform-style:preserve-3d;opacity:var(--ring-fade,1);filter:blur(var(--ring-blur,0));transition:opacity .3s,filter .3s}.velocity-orbit-circles__path{position:absolute;inset:0;border:var(--orbit-path-width) var(--ring-dash) var(--orbit-path);border-radius:50%;opacity:.48}.velocity-orbit-circles__image{position:absolute;display:grid;place-items:center;padding:0;border:var(--orbit-border-width) solid var(--orbit-border);border-radius:50%;background:var(--orbit-border);cursor:grab;transform:translate(-50%,-50%) rotate(var(--ring-counter-rotation,0deg))}.velocity-orbit-circles__image:active{cursor:grabbing}.velocity-orbit-circles__photo{display:block;width:100%;height:100%;overflow:hidden;border-radius:50%;transition:transform .25s}.velocity-orbit-circles__image:hover .velocity-orbit-circles__photo,.velocity-orbit-circles__image:focus-visible .velocity-orbit-circles__photo{transform:scale(var(--orbit-mag))}.velocity-orbit-circles__photo img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover}.velocity-orbit-circles__label{position:absolute;bottom:calc(100% + 8px);left:50%;z-index:4;max-width:180px;transform:translateX(-50%);border:1px solid #ffffff2b;border-radius:7px;background:#101014eF;padding:5px 8px;color:#fff;font-size:11px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s}.velocity-orbit-circles__image:hover .velocity-orbit-circles__label,.velocity-orbit-circles__image:focus-visible .velocity-orbit-circles__label{opacity:1}.velocity-orbit-circles__stage.has-entrance .velocity-orbit-circles__ring{animation:velocity-orbit-enter var(--orbit-duration) cubic-bezier(.2,.7,.2,1) both;animation-delay:calc(var(--ring-index) * var(--orbit-stagger))}@keyframes velocity-orbit-enter{from{opacity:0;scale:.72;filter:blur(8px)}to{opacity:var(--ring-fade,1);scale:1;filter:blur(var(--ring-blur,0))}}.velocity-orbit-circles:focus-within .velocity-orbit-circles__image:focus-visible{outline:2px solid #ff8b65;outline-offset:3px}@media(max-width:600px){.velocity-orbit-circles{min-height:320px}}@media(prefers-reduced-motion:reduce){.velocity-orbit-circles__ring,.velocity-orbit-circles__photo,.velocity-orbit-circles__label{transition:none!important;animation:none!important}}`}</style>
  </div>
}
