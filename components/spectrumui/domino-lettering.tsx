"use client"

import * as React from "react"

export interface DominoLetteringProps extends React.HTMLAttributes<HTMLSpanElement> {
  text?: string
  color?: string
  direction?: "left" | "right"
  fall?: "side" | "back"
  delay?: number
  stagger?: number
  hold?: number
  gravity?: number
  loop?: boolean
  loopDelay?: number
  clickTopple?: boolean
  intro?: boolean
  paused?: boolean
  fontSize?: number | string
  fontWeight?: number | string
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3"
}

/** Chain-tipple letters, then spring them upright in sequence. */
export function DominoLettering({
  text = "One good move", color = "currentColor", direction = "right", fall = "side",
  delay = 80, stagger = 38, hold = 850, gravity = 1, loop = false, loopDelay = 8000,
  clickTopple = true, intro = true, paused = false, fontSize = "clamp(2.5rem, 8vw, 6.5rem)",
  fontWeight = 800, as = "span", className, style, onClick, onKeyDown, ...props
}: DominoLetteringProps) {
  const [cycle, setCycle] = React.useState(intro ? 1 : 0)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const Tag: React.ElementType = as
  React.useEffect(() => {
    if (!loop || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    timer.current = setTimeout(() => setCycle(value => value + 1), Math.max(1000, loopDelay))
    return () => { if (timer.current) clearTimeout(timer.current) }
  }, [cycle, loop, loopDelay, paused])
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  const topple = () => { if (!paused) setCycle(value => value + 1) }
  const handleClick = (event: React.MouseEvent<HTMLSpanElement>) => { onClick?.(event); if (!event.defaultPrevented && clickTopple) topple() }
  const handleKey = (event: React.KeyboardEvent<HTMLSpanElement>) => {
    onKeyDown?.(event)
    if (!event.defaultPrevented && clickTopple && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); topple() }
  }
  const chars = Array.from(text)
  const count = Math.max(1, chars.length - 1)
  return <Tag className={["velocity-domino-lettering", className].filter(Boolean).join(" ")} aria-label={text} role="text" tabIndex={clickTopple ? 0 : undefined} onClick={handleClick} onKeyDown={handleKey} style={{ color, fontSize, fontWeight, "--domino-stagger": `${Math.max(0, stagger)}ms`, "--domino-delay": `${Math.max(0, delay)}ms`, "--domino-hold": `${Math.max(0, hold)}ms`, "--domino-gravity": Math.max(.2, Math.min(2.5, gravity)), ...style } as React.CSSProperties} {...props}>
    <span className="velocity-domino-lettering__sr">{text}</span>
    <span key={cycle} aria-hidden="true" className="velocity-domino-lettering__line" data-cycle={cycle} data-direction={direction} data-fall={fall} data-running={!paused && cycle > 0}>
      {chars.map((char, index) => <span key={`${index}-${char}`} className={char === " " ? "velocity-domino-lettering__space" : "velocity-domino-lettering__letter"} style={{ "--domino-index": direction === "right" ? index : count - index } as React.CSSProperties}>{char === " " ? "\u00a0" : char}</span>)}
    </span>
    <style>{`.velocity-domino-lettering{display:inline-block;max-width:100%;line-height:1.08;cursor:${clickTopple?"pointer":"inherit"};outline-offset:6px}.velocity-domino-lettering:focus-visible{outline:2px solid currentColor;border-radius:2px}.velocity-domino-lettering__line{display:inline-flex;flex-wrap:wrap;perspective:900px}.velocity-domino-lettering__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}.velocity-domino-lettering__letter{display:inline-block;transform-origin:50% 100%;backface-visibility:hidden}.velocity-domino-lettering__space{width:.28em}.velocity-domino-lettering__line[data-running=true] .velocity-domino-lettering__letter{animation:velocity-domino-${fall==='back'?'back':'side'} calc(var(--domino-hold) + 720ms) cubic-bezier(.2,.72,.28,1) both;animation-delay:calc(var(--domino-delay) + var(--domino-index)*var(--domino-stagger))}@keyframes velocity-domino-side{0%,22%{transform:rotateZ(0);filter:brightness(1)}42%{transform:rotateZ(calc(var(--domino-gravity)*${direction==='right'?'-':'+'}86deg));filter:brightness(.82)}55%{transform:rotateZ(calc(var(--domino-gravity)*${direction==='right'?'-':'+'}86deg))}74%,100%{transform:rotateZ(0);filter:brightness(1)}}@keyframes velocity-domino-back{0%,22%{transform:rotateX(0)}42%,55%{transform:rotateX(82deg) translateY(10%)}74%,100%{transform:rotateX(0)}}@media(prefers-reduced-motion:reduce){.velocity-domino-lettering__line[data-running=true] .velocity-domino-lettering__letter{animation:none!important}}`}</style>
  </Tag>
}
