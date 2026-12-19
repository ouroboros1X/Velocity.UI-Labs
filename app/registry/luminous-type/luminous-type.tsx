"use client"

import * as React from "react"

export interface LuminousTypeProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text?: string
  baseOpacity?: number
  radius?: number
  aspect?: number
  softness?: number
  tint?: string
  idle?: "drift" | "center" | "none"
  driftSpeed?: number
  clickToReveal?: boolean
  interactive?: boolean
  maxWidth?: string
  fontSize?: number | string
  fontWeight?: number | string
  letterSpacing?: string
  lineHeight?: number
  align?: "left" | "center" | "right"
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
  lightsRef?: React.Ref<{ lightsOn: () => void; lightsOff: () => void }>
}

/** Reveal dimmed real text through a soft, pointer-tracking spotlight. */
export function LuminousType({
  text = "Look a little closer. There is more here than meets the eye.",
  baseOpacity = .18, radius = 3, aspect = 1, softness = .65, tint = "#f59e0b",
  idle = "drift", driftSpeed = .35, clickToReveal = true, interactive = true,
  maxWidth = "20ch", fontSize = "clamp(2rem, 5vw, 3.75rem)", fontWeight = 600,
  letterSpacing = "-0.035em", lineHeight = 1.15, align = "center", as = "p",
  lightsRef, className, style, ...props
}: LuminousTypeProps) {
  const root = React.useRef<HTMLElement>(null)
  const frame = React.useRef<number | null>(null)
  const pointer = React.useRef({ x: 50, y: 50, tx: 50, ty: 50, inside: false, on: false })
  const [revealed, setRevealed] = React.useState(false)
  const radiusY = Math.max(.2, radius)
  const radiusX = Math.max(.2, radius * aspect)
  const lightsOn = React.useCallback(() => { pointer.current.on = true; setRevealed(true); root.current?.style.setProperty("--light-x", "50%"); root.current?.style.setProperty("--light-y", "50%") }, [])
  const lightsOff = React.useCallback(() => { pointer.current.on = false; setRevealed(false) }, [])
  React.useImperativeHandle(lightsRef, () => ({ lightsOn, lightsOff }), [lightsOn, lightsOff])
  React.useEffect(() => {
    let last = 0
    const tick = (time: number) => {
      const el = root.current
      if (!el) return
      const state = pointer.current
      const dt = Math.min(48, time - (last || time)); last = time
      if (!state.inside && !state.on && idle === "drift" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        state.tx = 50 + Math.sin(time * .00019 * driftSpeed) * 21
        state.ty = 50 + Math.cos(time * .00013 * driftSpeed) * 17
      } else if (!state.inside && !state.on && idle === "center") { state.tx = 50; state.ty = 50 }
      const ease = 1 - Math.pow(.82, dt / 16)
      state.x += (state.tx - state.x) * ease
      state.y += (state.ty - state.y) * ease
      el.style.setProperty("--light-x", `${state.x}%`)
      el.style.setProperty("--light-y", `${state.y}%`)
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
    return () => { if (frame.current !== null) cancelAnimationFrame(frame.current) }
  }, [idle, driftSpeed])
  const move = (event: React.PointerEvent<HTMLElement>) => {
    props.onPointerMove?.(event)
    if (!interactive || event.pointerType === "touch") return
    const box = event.currentTarget.getBoundingClientRect()
    const s = pointer.current
    s.inside = true; s.on = true
    s.tx = Math.max(0, Math.min(100, (event.clientX - box.left) / box.width * 100))
    s.ty = Math.max(0, Math.min(100, (event.clientY - box.top) / box.height * 100))
    if (!revealed) setRevealed(true)
  }
  const Tag = as
  const softnessValue = Math.max(.05, Math.min(1, softness))
  const extraStyle = { "--light-base": Math.max(0, Math.min(1, baseOpacity)), "--spot-xr": `${radiusX}em`, "--spot-yr": `${radiusY}em`, "--spot-edge": `${Math.round(92 - softnessValue * 50)}%`, "--spot-tint": tint, "--spot-on": revealed ? 1 : 0 } as React.CSSProperties
  return <Tag ref={root as React.Ref<never>} {...props} aria-label={text} className={["luminous-type", className].filter(Boolean).join(" ")}
    onPointerMove={move}
    onPointerEnter={event => { props.onPointerEnter?.(event); if (interactive && event.pointerType !== "touch") { pointer.current.inside = true; pointer.current.on = true; setRevealed(true) } }}
    onPointerLeave={event => { props.onPointerLeave?.(event); pointer.current.inside = false; if (idle === "none") { pointer.current.on = false; setRevealed(false) } }}
    onClick={event => { props.onClick?.(event); if (clickToReveal && !event.defaultPrevented) { pointer.current.on = !pointer.current.on; setRevealed(pointer.current.on) } }}
    style={{ display: "grid", maxWidth, marginInline: align === "center" ? "auto" : undefined, textAlign: align, fontSize, fontWeight, letterSpacing, lineHeight, ...extraStyle, ...style }}>
    <span className="luminous-type__base" aria-hidden="true">{text}</span>
    <span className="luminous-type__light" aria-hidden="true">{text}</span>
    <style>{`.luminous-type{position:relative;cursor:${interactive?"crosshair":"default"}}.luminous-type__base,.luminous-type__light{grid-area:1/1}.luminous-type__base{color:currentColor;opacity:var(--light-base)}.luminous-type__light{color:currentColor;opacity:var(--spot-on);-webkit-mask-image:radial-gradient(ellipse var(--spot-xr) var(--spot-yr) at var(--light-x,50%) var(--light-y,50%),#000 0%,#000 var(--spot-edge),transparent 100%);mask-image:radial-gradient(ellipse var(--spot-xr) var(--spot-yr) at var(--light-x,50%) var(--light-y,50%),#000 0%,#000 var(--spot-edge),transparent 100%);text-shadow:0 0 calc(var(--spot-yr)*.6) color-mix(in srgb,var(--spot-tint),transparent 55%);transition:opacity 220ms ease}.luminous-type:focus-visible{outline:2px solid var(--spot-tint);outline-offset:5px}@media(prefers-reduced-motion:reduce){.luminous-type__light{transition:none}}`}</style>
  </Tag>
}
