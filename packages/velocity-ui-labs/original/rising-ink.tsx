"use client"

import * as React from "react"

export interface RisingInkProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string
  colors?: [string, string]
  lift?: number
  radius?: number
  plates?: number
  interactive?: boolean
  paused?: boolean
}

/** Lift individual letterforms into CSS 3D extrusion near the pointer. */
export function RisingInk({
  text,
  colors = ["#f2a77f", "#c34f24"],
  lift = .5,
  radius = 1.4,
  plates = 7,
  interactive = true,
  paused = false,
  className,
  style,
  onPointerMove,
  onPointerLeave,
  ...props
}: RisingInkProps) {
  const root = React.useRef<HTMLSpanElement>(null)
  const frame = React.useRef<number | null>(null)
  const reduced = React.useRef(false)
  const chars = React.useMemo(() => Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text), part => part.segment), [text])
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    reduced.current = media.matches
    const update = () => { reduced.current = media.matches; if (media.matches) clearLift() }
    media.addEventListener("change", update)
    return () => {
      media.removeEventListener("change", update)
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [])
  const clearLift = () => root.current?.querySelectorAll<HTMLElement>("[data-ink-glyph]").forEach(node => node.style.setProperty("--ink-lift", "0px"))
  const move = (event: React.PointerEvent<HTMLSpanElement>) => {
    onPointerMove?.(event)
    if (!interactive || paused || reduced.current || event.pointerType === "touch" || event.defaultPrevented || !root.current) return
    const target = root.current
    const x = event.clientX
    const y = event.clientY
    if (frame.current !== null) cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const size = Number.parseFloat(getComputedStyle(target).fontSize) || 16
      const influence = size * Math.max(.3, radius)
      target.querySelectorAll<HTMLElement>("[data-ink-glyph]").forEach(node => {
        const rect = node.getBoundingClientRect()
        const dx = x - (rect.left + rect.width / 2)
        const dy = y - (rect.top + rect.height / 2)
        const distance = Math.hypot(dx, dy)
        const strength = Math.max(0, 1 - distance / influence)
        node.style.setProperty("--ink-lift", `${Math.min(1.5, Math.max(0, lift)) * size * strength}px`)
        node.style.setProperty("--ink-tilt", `${Math.max(-12, Math.min(12, dx / Math.max(1, influence) * 12))}deg`)
      })
    })
  }
  const leave = (event: React.PointerEvent<HTMLSpanElement>) => {
    onPointerLeave?.(event)
    if (frame.current !== null) cancelAnimationFrame(frame.current)
    if (!event.defaultPrevented) clearLift()
  }
  const depth = Math.max(1, Math.min(16, Math.floor(plates)))
  const shadow = Array.from({ length: depth }, (_, i) => `0 ${i + 1}px 0 color-mix(in srgb,var(--ink-far) ${Math.round(80 - i * 30 / depth)}%, transparent)`).join(",")
  return <span ref={root} className={["velocity-rising-ink", paused ? "is-paused" : "", className].filter(Boolean).join(" ")} aria-label={text}
    onPointerMove={move} onPointerLeave={leave}
    style={{ "--ink-near": colors[0], "--ink-far": colors[1], "--ink-shadow": shadow, ...style } as React.CSSProperties} {...props}>
    <span className="velocity-rising-ink__visual" aria-hidden="true">{chars.map((char, index) => <span key={index} data-ink-glyph="" className="velocity-rising-ink__glyph">{char === " " ? "\u00a0" : char}</span>)}</span>
    <style>{`.velocity-rising-ink{display:inline-block;perspective:900px}.velocity-rising-ink__visual{display:inline;white-space:pre-wrap}.velocity-rising-ink__glyph{position:relative;display:inline-block;transform:translate3d(0,calc(var(--ink-lift,0px)*-.12),var(--ink-lift,0px)) rotateX(var(--ink-tilt,0deg));transform-style:preserve-3d;transform-origin:center bottom;color:var(--ink-near);text-shadow:var(--ink-shadow);transition:transform .2s cubic-bezier(.2,.75,.2,1),color .2s,text-shadow .2s}.velocity-rising-ink__glyph:not(:empty):hover{color:var(--ink-far)}.velocity-rising-ink.is-paused .velocity-rising-ink__glyph{--ink-lift:0px!important}@media(prefers-reduced-motion:reduce){.velocity-rising-ink__glyph{transform:none!important;transition:none!important;text-shadow:none!important}}`}</style>
  </span>
}
