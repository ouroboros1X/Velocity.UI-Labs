"use client"

import * as React from "react"

export interface MeshLetteringProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string
  colors?: [string, string]
  sheen?: number
  gloss?: number
  iridescence?: number
  depth?: number
  weave?: number
  weaveSize?: number
  wind?: number
  windAngle?: number
  flow?: number
  paused?: boolean
  interactive?: boolean
}

/** A lightweight satin-and-sheen text treatment built with CSS layers. */
export function MeshLettering({
  text,
  colors = ["#9b7cff", "#e6dcff"],
  sheen = 1,
  gloss = .6,
  iridescence = .5,
  depth = .5,
  weave = 0,
  weaveSize = 5,
  wind = 1,
  windAngle = -18,
  flow = 1,
  paused = false,
  interactive = true,
  onPointerMove,
  onPointerLeave,
  className,
  style,
  ...props
}: MeshLetteringProps) {
  const root = React.useRef<HTMLSpanElement>(null)
  const reduce = React.useRef(false)
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    reduce.current = media.matches
    const update = () => { reduce.current = media.matches }
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])
  const move = (event: React.PointerEvent<HTMLSpanElement>) => {
    onPointerMove?.(event)
    if (!interactive || event.pointerType === "touch" || event.defaultPrevented || reduce.current || !root.current) return
    const bounds = root.current.getBoundingClientRect()
    root.current.style.setProperty("--silk-x", `${((event.clientX - bounds.left) / Math.max(1, bounds.width)) * 100}%`)
    root.current.style.setProperty("--silk-y", `${((event.clientY - bounds.top) / Math.max(1, bounds.height)) * 100}%`)
  }
  const handleLeave = (event: React.PointerEvent<HTMLSpanElement>) => {
    onPointerLeave?.(event)
    if (!event.defaultPrevented) {
      root.current?.style.setProperty("--silk-x", "50%")
      root.current?.style.setProperty("--silk-y", "50%")
    }
  }
  const textureOpacity = Math.max(0, Math.min(1, weave)) * .32
  return <span ref={root} className={["velocity-mesh-lettering", paused ? "is-paused" : "", className].filter(Boolean).join(" ")} aria-label={text}
    onPointerMove={move} onPointerLeave={handleLeave}
    style={{
      "--silk-color": colors[0], "--silk-sheen": colors[1],
      "--silk-strength": `${Math.max(0, Math.min(2, sheen)) * 45}%`,
      "--silk-contrast": `${1 + Math.max(0, Math.min(1, gloss)) * .3}`,
      "--silk-depth": `${Math.max(0, Math.min(1.5, depth)) * 66.67}%`,
      "--silk-weave": textureOpacity,
      "--silk-weave-size": `${Math.max(2, weaveSize)}px`,
      "--silk-wind": `${Math.max(0, Math.min(2, wind))}`,
      "--silk-angle": `${windAngle}deg`, "--silk-duration": `${14 / Math.max(.1, wind * Math.max(.1, flow))}s`,
      "--silk-iridescence": `${Math.max(0, Math.min(1, iridescence)) * 45}%`,
      ...style,
    } as React.CSSProperties} {...props}>
    <span className="velocity-mesh-lettering__visual" aria-hidden="true">{text}</span>
    <style>{`.velocity-mesh-lettering{display:inline-block;position:relative;max-width:100%;color:transparent}.velocity-mesh-lettering__visual{display:block;color:transparent;background-image:repeating-linear-gradient(var(--silk-angle),transparent 0 3px,rgba(255,255,255,var(--silk-weave)) 3px var(--silk-weave-size)),radial-gradient(ellipse at var(--silk-x,50%) var(--silk-y,50%),color-mix(in srgb,var(--silk-sheen) var(--silk-strength),transparent),transparent 38%),linear-gradient(120deg,var(--silk-color),color-mix(in srgb,var(--silk-sheen) var(--silk-iridescence),var(--silk-color)) 32%,var(--silk-sheen) 48%,var(--silk-color) 68%,var(--silk-sheen));background-size:100% 100%,220% 220%,280% 180%;background-position:0 0,var(--silk-x,50%) var(--silk-y,50%),0% 50%;background-clip:text;-webkit-background-clip:text;filter:contrast(var(--silk-contrast)) drop-shadow(0 1px 0 color-mix(in srgb,var(--silk-color) var(--silk-depth),transparent));animation:velocity-silk-flow var(--silk-duration) ease-in-out infinite alternate;transition:background-position .35s ease}.velocity-mesh-lettering.is-paused .velocity-mesh-lettering__visual{animation-play-state:paused}@keyframes velocity-silk-flow{to{background-position:0 0,var(--silk-x,50%) var(--silk-y,50%),100% 50%}}@media(prefers-reduced-motion:reduce){.velocity-mesh-lettering__visual{animation:none!important;transition:none!important}}`}</style>
  </span>
}
