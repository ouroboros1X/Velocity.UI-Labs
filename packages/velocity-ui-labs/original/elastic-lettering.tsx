"use client"

import * as React from "react"

type LetterNode = { node: HTMLSpanElement; x: number; y: number; vx: number; vy: number; rotate: number; vr: number; scale: number; vs: number; targetX: number; targetY: number; targetRotate: number; targetScale: number }
export interface ElasticLetteringProps extends React.HTMLAttributes<HTMLDivElement> {
  text?: string
  color?: string
  tensionColor?: string
  fontSize?: number | string
  fontWeight?: number | string
  letterSpacing?: string
  tension?: number
  stiffness?: number
  damping?: number
  bounce?: number
  squash?: number
  tilt?: number
  reach?: number
  lift?: number
  pluckStrength?: number
  echoes?: number
  echoColors?: readonly [string, string]
  echoOpacity?: number
  echoLag?: number
  followStrength?: number
  scatterOnHover?: boolean
  scatterVelocity?: number
  scatterRotation?: number
  scatterScale?: number
  scatterReturnAfter?: number
  scatterDuration?: number
  pluckOnClick?: boolean
  throwable?: boolean
  interactive?: boolean
  align?: "left" | "center" | "right"
}

/** Let readers grab a phrase, pull its letters, and watch the spring settle. */
export function ElasticLettering({
  text = "Built to bounce back", color = "currentColor", tensionColor = "#f97316",
  fontSize = "clamp(2.5rem, 8vw, 6rem)", fontWeight = 800, letterSpacing = "-.04em",
  tension = .65, stiffness = .14, damping = .82, bounce = .55, squash = .35,
  tilt = .7, reach = 120, lift = .5, pluckStrength = 1, pluckOnClick = true,
  throwable = true, interactive = true, align = "center", echoes = 0, echoColors = ["#fb7185", "#8b5cf6"], echoOpacity = .65, echoLag = 1, followStrength = 0, scatterOnHover = false, scatterVelocity = 200, scatterRotation = 90, scatterScale = 1, scatterReturnAfter = 1, scatterDuration = 2, className, style, onPointerDown,
  onPointerMove, onPointerUp, onPointerCancel, onPointerEnter, onPointerLeave, onClick, onKeyDown, ...props
}: ElasticLetteringProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const nodes = React.useRef<LetterNode[]>([])
  const frame = React.useRef<number | null>(null)
  const scatterTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const scattered = React.useRef(false)
  const drag = React.useRef<{ id: number; x: number; y: number; lastX: number; lastY: number; time: number; vx: number; vy: number } | null>(null)
  const reduced = React.useRef(false)
  const tokenized = React.useMemo(() => text.split(/(\s+)/).filter(Boolean), [text])
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    reduced.current = media.matches
    const change = () => { reduced.current = media.matches; if (reduced.current) { if (frame.current !== null) cancelAnimationFrame(frame.current); frame.current = null; nodes.current.forEach(resetNode) } }
    media.addEventListener("change", change)
    return () => { media.removeEventListener("change", change); if (frame.current !== null) cancelAnimationFrame(frame.current) }
  }, [])
  React.useLayoutEffect(() => {
    nodes.current = Array.from(root.current?.querySelectorAll<HTMLSpanElement>("[data-elastic-letter]") ?? []).map(node => ({ node, x: 0, y: 0, vx: 0, vy: 0, rotate: 0, vr: 0, scale: 1, vs: 0, targetX: 0, targetY: 0, targetRotate: 0, targetScale: 1 }))
  }, [text])
  const apply = (item: LetterNode) => {
    item.node.style.transform = `translate3d(${item.x.toFixed(2)}px,${item.y.toFixed(2)}px,0) rotate(${item.rotate.toFixed(2)}deg) scale(${item.scale.toFixed(3)})`
    item.node.style.color = Math.abs(item.x) + Math.abs(item.y) > 2 ? tensionColor : color
    const count = Math.max(0, Math.min(6, Math.floor(echoes))), opacity = Math.max(0, Math.min(1, echoOpacity))
    item.node.style.textShadow = Array.from({ length: count }, (_, i) => { const lag = (i + 1) * Math.max(0, echoLag); const hue = echoColors[i % echoColors.length]; return `${(-item.x * lag * .12).toFixed(1)}px ${(-item.y * lag * .12).toFixed(1)}px 0 color-mix(in srgb, ${hue} ${Math.round(opacity * 100)}%, transparent)` }).join(",")
  }
  function resetNode(item: LetterNode) { item.x = item.y = item.rotate = item.vx = item.vy = item.vr = item.vs = 0; item.scale = item.targetScale = 1; item.targetX = item.targetY = item.targetRotate = 0; item.node.style.transform = ""; item.node.style.color = "" }
  const animate = () => {
    if (frame.current !== null) return
    const tick = () => {
      let moving = false
      for (const item of nodes.current) {
        const k = Math.max(.025, Math.min(.5, stiffness))
        item.vx = (item.vx + (item.targetX - item.x) * k) * Math.max(.5, Math.min(.99, damping))
        item.vy = (item.vy + (item.targetY - item.y) * k) * Math.max(.5, Math.min(.99, damping))
        item.vr = (item.vr + (item.targetRotate - item.rotate) * k) * damping
        item.vs = (item.vs + (item.targetScale - item.scale) * k) * damping
        item.x += item.vx; item.y += item.vy; item.rotate += item.vr; item.scale += item.vs
        apply(item)
        if (Math.abs(item.x - item.targetX) + Math.abs(item.y - item.targetY) + Math.abs(item.rotate - item.targetRotate) + Math.abs(item.scale - item.targetScale) > .08 || Math.abs(item.vx) + Math.abs(item.vy) + Math.abs(item.vr) + Math.abs(item.vs) > .08) moving = true
        else resetNode(item)
      }
      if (moving) frame.current = requestAnimationFrame(tick)
      else frame.current = null
    }
    frame.current = requestAnimationFrame(tick)
  }
  const pluck = (x: number, y: number, vx = 0, vy = 0) => {
    if (!root.current || !interactive || reduced.current) return
    const bounds = root.current.getBoundingClientRect()
    const px = x - bounds.left, py = y - bounds.top
    for (const item of nodes.current) {
      const box = item.node.getBoundingClientRect(), cx = box.left + box.width / 2 - bounds.left, cy = box.top + box.height / 2 - bounds.top
      const dx = cx - px, dy = cy - py, dist = Math.hypot(dx, dy), radius = Math.max(16, reach)
      const influence = Math.max(0, 1 - dist / radius) ** 2 * Math.max(0, pluckStrength)
      if (influence < .01) continue
      item.vx += (dx >= 0 ? 1 : -1) * (12 + Math.abs(vx) * 1.8) * influence
      item.vy -= (14 + Math.abs(vy) * 1.5 + lift * 18) * influence
      item.vr += (dx >= 0 ? 1 : -1) * (12 + tilt * 18) * influence
      item.vs -= squash * .18 * influence
    }
    animate()
  }
  const pointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event)
    if (event.defaultPrevented || !interactive || reduced.current || !event.isPrimary) return
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY, time: performance.now(), vx: 0, vy: 0 }
    if (event.pointerType === "mouse") event.currentTarget.setPointerCapture(event.pointerId)
  }
  const pointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    const d = drag.current
    if (event.defaultPrevented || !interactive || reduced.current) return
    if (!d) {
      if (followStrength <= 0 || event.pointerType === "touch" || scattered.current) return
      const reachPx = Math.max(16, reach), strength = Math.max(0, Math.min(1, followStrength))
      for (const item of nodes.current) { const box = item.node.getBoundingClientRect(), dx = event.clientX - (box.left + box.width / 2), dy = event.clientY - (box.top + box.height / 2), influence = Math.max(0, 1 - Math.hypot(dx, dy) / reachPx); item.targetX = Math.max(-reachPx, Math.min(reachPx, dx * strength * influence)); item.targetY = Math.max(-reachPx * .5, Math.min(reachPx * .5, dy * strength * influence)); item.targetRotate = Math.max(-18, Math.min(18, dx / reachPx * 12 * influence)); item.targetScale = 1 + Math.max(0, lift) * .08 * influence }
      animate(); return
    }
    if (d.id !== event.pointerId) return
    const now = performance.now(), dt = Math.max(8, now - d.time)
    d.vx = (event.clientX - d.lastX) / dt * 16; d.vy = (event.clientY - d.lastY) / dt * 16
    d.lastX = event.clientX; d.lastY = event.clientY; d.time = now; d.x = event.clientX; d.y = event.clientY
    const bounds = event.currentTarget.getBoundingClientRect()
    for (const item of nodes.current) {
      const box = item.node.getBoundingClientRect(), dx = event.clientX - (box.left + box.width / 2), dy = event.clientY - (box.top + box.height / 2)
      const dist = Math.hypot(dx, dy), influence = Math.max(0, 1 - dist / Math.max(16, reach)) ** 2
      item.targetX = dx * tension * influence; item.targetY = dy * tension * influence
      item.targetRotate = Math.max(-30, Math.min(30, dx / Math.max(1, reach) * tilt * 24)) * influence
      item.targetScale = 1 - squash * influence * .16
      item.x += (item.targetX - item.x) * .55; item.y += (item.targetY - item.y) * .55; item.rotate += (item.targetRotate - item.rotate) * .55; item.scale += (item.targetScale - item.scale) * .55
      apply(item)
    }
    void bounds
  }
  const pointerUp = (event: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    if (cancelled) onPointerCancel?.(event); else onPointerUp?.(event)
    const d = drag.current
    if (!d || d.id !== event.pointerId) return
    drag.current = null
    for (const item of nodes.current) {
      item.targetX = item.targetY = item.targetRotate = 0
      if (throwable) { item.vx += d.vx * bounce * .18; item.vy += d.vy * bounce * .18 }
    }
    animate()
  }
  const scatter = () => { if (!interactive || !scatterOnHover || reduced.current || !nodes.current.length) return; scattered.current = true; if (scatterTimer.current) clearTimeout(scatterTimer.current); const rect = root.current?.getBoundingClientRect(); nodes.current.forEach(item => { const box = item.node.getBoundingClientRect(), dx = box.left + box.width / 2 - (rect?.left ?? 0) - (rect?.width ?? 0) / 2, dy = box.top + box.height / 2 - (rect?.top ?? 0) - (rect?.height ?? 0) / 2, length = Math.max(1, Math.hypot(dx, dy)), travel = Math.max(0, scatterVelocity) * Math.max(.1, scatterDuration) * .22; item.targetX = dx / length * travel + (Math.random() - .5) * travel * .45; item.targetY = dy / length * travel + (Math.random() - .5) * travel * .45; item.targetRotate = (Math.random() - .5) * scatterRotation * 2; item.targetScale = Math.max(.2, scatterScale) }); animate(); scatterTimer.current = setTimeout(() => { scattered.current = false; nodes.current.forEach(item => { item.targetX = item.targetY = item.targetRotate = 0; item.targetScale = 1 }); animate() }, Math.max(0, scatterReturnAfter) * 1000) }
  const pointerEnter = (event: React.PointerEvent<HTMLDivElement>) => { onPointerEnter?.(event); if (!event.defaultPrevented && event.pointerType !== "touch") scatter() }
  const pointerLeave = (event: React.PointerEvent<HTMLDivElement>) => { onPointerLeave?.(event); if (scattered.current) return; if (!drag.current) { nodes.current.forEach(item => { item.targetX = item.targetY = item.targetRotate = 0; item.targetScale = 1 }); animate() } }
  const click = (event: React.MouseEvent<HTMLDivElement>) => { onClick?.(event); if (!event.defaultPrevented && pluckOnClick) pluck(event.clientX, event.clientY) }
  const keyDown = (event: React.KeyboardEvent<HTMLDivElement>) => { onKeyDown?.(event); if (!event.defaultPrevented && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); const box = root.current?.getBoundingClientRect(); if (box) pluck(box.left + box.width / 2, box.top + box.height / 2) } }
  return <div ref={root} className={["velocity-elastic-lettering", className].filter(Boolean).join(" ")} role="text" aria-label={text} tabIndex={interactive ? 0 : undefined} onPointerDown={pointerDown} onPointerEnter={pointerEnter} onPointerMove={pointerMove} onPointerLeave={pointerLeave} onPointerUp={pointerUp} onPointerCancel={event => pointerUp(event, true)} onClick={click} onKeyDown={keyDown} style={{ color, fontSize, fontWeight, letterSpacing, textAlign: align, "--elastic-tension-color": tensionColor, ...style } as React.CSSProperties} {...props}>
    <span className="velocity-elastic-lettering__sr">{text}</span>
    <span className="velocity-elastic-lettering__words" aria-hidden="true">{tokenized.map((token, wi) => /^\s+$/.test(token) ? <span key={`space-${wi}`} className="velocity-elastic-lettering__space">{token.replace(/ /g, "\u00a0")}</span> : <span key={`word-${wi}`} className="velocity-elastic-lettering__word">{Array.from(token).map((char, i) => <span data-elastic-letter key={`${wi}-${i}`} className="velocity-elastic-lettering__letter">{char}</span>)}</span>)}</span>
    <style>{`.velocity-elastic-lettering{display:block;width:100%;touch-action:pan-y;cursor:grab;user-select:none;outline-offset:8px}.velocity-elastic-lettering:active{cursor:grabbing}.velocity-elastic-lettering:focus-visible{outline:2px solid currentColor;border-radius:3px}.velocity-elastic-lettering__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}.velocity-elastic-lettering__words{display:flex;flex-wrap:wrap;justify-content:${align==='center'?'center':align==='right'?'flex-end':'flex-start'};align-items:baseline;line-height:1.08}.velocity-elastic-lettering__word{display:inline-flex;white-space:nowrap}.velocity-elastic-lettering__letter{display:inline-block;transform-origin:50% 90%;will-change:transform,color;transition:color .12s}.velocity-elastic-lettering__space{white-space:pre;display:inline-block;width:.28em}.velocity-elastic-lettering:focus-visible .velocity-elastic-lettering__letter{transition:color .12s}@media(prefers-reduced-motion:reduce){.velocity-elastic-lettering__letter{will-change:auto!important;transition:none!important}}`}</style>
  </div>
}
