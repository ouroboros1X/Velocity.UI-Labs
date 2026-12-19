"use client"

import * as React from "react"

export type CircleStackItem = { id?: string; image: string; alt?: string }
export interface CircleStackProps extends React.HTMLAttributes<HTMLDivElement> {
  items: CircleStackItem[]; size?: number; tilt?: number; stackGap?: number; interval?: number; transitionDuration?: number; paused?: boolean
  surfaceColor?: string; borderColor?: string; borderWidth?: number; onActiveChange?: (index: number) => void
}

/** A tilted stack of circular image discs that lifts and cycles the active disc. */
export function CircleStack({
  items, size = 410, tilt = 60, stackGap = 45, interval = 4000, transitionDuration = .9, paused = false,
  surfaceColor = "#f7f6f2", borderColor = "#171717", borderWidth = 1, onActiveChange,
  className, style, onKeyDown, ...props
}: CircleStackProps) {
  const [active, setActive] = React.useState(0)
  const [reduced, setReduced] = React.useState(false)
  const change = React.useCallback((next: number) => {
    if (!items.length) return
    const index = (next % items.length + items.length) % items.length
    if (active !== index) { setActive(index); onActiveChange?.(index) }
  }, [items.length, onActiveChange, active])
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)"), sync = () => setReduced(media.matches)
    sync(); media.addEventListener("change", sync); return () => media.removeEventListener("change", sync)
  }, [])
  React.useEffect(() => {
    if (paused || reduced || items.length < 2) return
    const timer = setInterval(() => change(active + 1), Math.max(500, interval))
    return () => clearInterval(timer)
  }, [active, change, interval, items.length, paused, reduced])
  const keyDown = (event: React.KeyboardEvent<HTMLDivElement>) => { onKeyDown?.(event); if (event.key === "ArrowRight" || event.key === "ArrowDown") { event.preventDefault(); change(active + 1) } if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); change(active - 1) } }
  const visible = items.map((item, index) => ({ item, index, order: (index - active + items.length) % Math.max(1, items.length) })).filter(({ order }) => order < 4).reverse()
  return <div {...props} className={`velocity-circle-stack ${className ?? ""}`} style={{ "--stack-size": `${Math.max(220, size)}px`, "--stack-tilt": `${Math.max(0, Math.min(88, tilt))}deg`, "--stack-gap": `${Math.max(10, stackGap)}px`, "--stack-duration": `${Math.max(.1, transitionDuration)}s`, "--stack-surface": surfaceColor, "--stack-border": borderColor, "--stack-border-width": `${Math.max(0, borderWidth)}px`, ...style } as React.CSSProperties} role="region" aria-label={props["aria-label"] ?? "Circular image stack"} tabIndex={0} onKeyDown={keyDown}>
    <div className="velocity-circle-stack__stage" aria-live="polite">{visible.map(({ item, index, order }) => <button key={item.id ?? `${item.image}-${index}`} type="button" className={`velocity-circle-stack__disc ${index === active ? "is-active" : ""}`} aria-label={`${item.alt ?? `Image ${index + 1}`}${index === active ? ", active" : ""}`} aria-pressed={index === active} onClick={() => change(index)} style={{ "--disc-order": order, "--disc-top": `${-order * 13}px`, "--disc-depth": `${-order * 9}px`, zIndex: 20 - order, filter: `brightness(${1-order*.1})`, backgroundImage: `linear-gradient(155deg, #ffffff12, #0002), url("${item.image.replaceAll('"','%22')}")` } as React.CSSProperties}><span className="velocity-circle-stack__edge" aria-hidden="true" /></button>)}</div>
    <div className="velocity-circle-stack__pager" aria-label={`Image ${active + 1} of ${items.length}`}>{String(active + 1).padStart(2, "0")} <span>/</span> {String(items.length).padStart(2, "0")}</div>
    <style>{`.velocity-circle-stack{display:grid;width:100%;min-height:320px;place-items:center;align-content:center;gap:14px;overflow:hidden;color:inherit;touch-action:pan-y}.velocity-circle-stack__stage{position:relative;width:min(100%,var(--stack-size));aspect-ratio:1;perspective:1100px;transform-style:preserve-3d}.velocity-circle-stack__disc{position:absolute;top:50%;left:50%;width:94%;height:94%;overflow:hidden;border:var(--stack-border-width) solid var(--stack-border);border-radius:50%;background-color:var(--stack-surface);background-position:center;background-size:cover;box-shadow:0 16px 32px #0003,inset 0 0 0 1px #ffffff38;transform:translate(-50%,-50%) translateY(var(--disc-top)) translateZ(var(--disc-depth)) rotateX(var(--stack-tilt));transition:transform var(--stack-duration) cubic-bezier(.2,.75,.2,1),box-shadow var(--stack-duration),filter var(--stack-duration);cursor:pointer}.velocity-circle-stack__disc.is-active{transform:translate(-50%,-50%) translateY(calc(0px - var(--stack-gap) - 35px)) translateZ(42px) rotateX(var(--stack-tilt));box-shadow:0 28px 45px #0004,inset 0 0 0 1px #ffffff60}.velocity-circle-stack__edge{position:absolute;left:3%;right:3%;bottom:-2%;height:21%;border:1px solid color-mix(in srgb,var(--stack-border) 42%,transparent);border-radius:50%;background:linear-gradient(to bottom,color-mix(in srgb,var(--stack-surface) 80%,#777),var(--stack-surface));transform:rotateX(70deg);pointer-events:none}.velocity-circle-stack__pager{font:600 10px/1 ui-monospace,monospace;letter-spacing:.16em;opacity:.58}.velocity-circle-stack__pager span{padding:0 6px;opacity:.55}@media(max-width:600px){.velocity-circle-stack{min-height:280px}}@media(prefers-reduced-motion:reduce){.velocity-circle-stack__disc{transition:none!important}}`}</style>
  </div>
}
