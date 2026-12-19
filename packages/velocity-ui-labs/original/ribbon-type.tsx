"use client"

import * as React from "react"

export interface RibbonTypeProps extends React.SVGProps<SVGSVGElement> {
  text?: string
  separator?: string
  colors?: [string, string]
  band?: boolean
  path?: "wave" | "loop" | "helix"
  pathData?: string
  viewBox?: string
  pathScale?: number
  ribbons?: number
  gap?: number
  ribbonWidth?: number
  speed?: number
  direction?: "left" | "right"
  paused?: boolean
}

/** Text riding on softly twisted, animated SVG ribbon paths. */
export function RibbonType({
  text = "MAKE SPACE FOR IDEAS",
  separator = " · ",
  colors = ["#ea580c", "#fff7ed"],
  band = true,
  path = "wave",
  pathData,
  viewBox = "0 0 1100 260",
  pathScale = 1,
  ribbons = 1,
  gap = 42,
  ribbonWidth = 52,
  speed = 80,
  direction = "left",
  paused = false,
  className,
  style,
  ...props
}: RibbonTypeProps) {
  const id = React.useId().replace(/:/g, "")
  const count = Math.max(1, Math.min(3, Math.floor(ribbons)))
  const message = `${text}${separator}`
  const repeated = Array.from({ length: 8 }, () => message).join("")
  const animationTime = Math.max(8, 1400 / Math.max(8, speed))
  const [viewX, viewY, viewWidth, viewHeight] = viewBox.split(/\s+/).map(Number)
  const scale = Math.max(.25, Math.min(2, pathScale))
  const pathTransform = `translate(${viewX + viewWidth / 2} ${viewY + viewHeight / 2}) scale(${scale}) translate(${-viewX - viewWidth / 2} ${-viewY - viewHeight / 2})`
  const curve = (index: number) => {
    if (pathData) return pathData
    const shift = (index - (count - 1) / 2) * Math.max(0, gap)
    if (path === "loop") return `M550 ${130 + shift} a${Math.max(100, 270 - Math.abs(shift))} ${Math.max(30, 88 - Math.abs(shift) * .2)} 0 1 1 1 0 a${Math.max(100, 270 - Math.abs(shift))} ${Math.max(30, 88 - Math.abs(shift) * .2)} 0 1 1 -1 0`
    const wave = path === "helix" ? 1.6 : 1
    const y = 130 + shift
    return `M-20 ${y} C160 ${y - 90 * wave}, 250 ${y + 90 * wave}, 390 ${y} S610 ${y - 90 * wave}, 750 ${y} S970 ${y + 90 * wave}, 1120 ${y}`
  }
  return <svg viewBox={viewBox} preserveAspectRatio="none" role="img" aria-label={text}
    className={["velocity-ribbon-type", paused ? "is-paused" : "", className].filter(Boolean).join(" ")}
    style={{ "--ribbon-time": `${animationTime}s`, "--ribbon-band": colors[0], "--ribbon-ink": colors[1], "--ribbon-width": `${Math.max(18, ribbonWidth)}px`, "--ribbon-flow": direction === "left" ? "normal" : "reverse", ...style } as React.CSSProperties} {...props}>
    <defs>{Array.from({ length: count }, (_, i) => <path key={i} id={`${id}-path-${i}`} d={curve(i)} transform={pathData ? pathTransform : undefined} />)}</defs>
    {Array.from({ length: count }, (_, i) => <g key={i} className="velocity-ribbon-type__lane">
      {band && <use href={`#${id}-path-${i}`} className="velocity-ribbon-type__band" />}
      <text className="velocity-ribbon-type__text"><textPath href={`#${id}-path-${i}`} startOffset="0%">{repeated}</textPath></text>
    </g>)}
    <style>{`.velocity-ribbon-type{display:block;width:100%;height:auto;min-height:120px;overflow:visible;color:var(--ribbon-ink)}.velocity-ribbon-type__lane{transform-style:preserve-3d}.velocity-ribbon-type__band{fill:none;stroke:var(--ribbon-band);stroke-width:var(--ribbon-width);stroke-linecap:round;opacity:.92;filter:drop-shadow(0 8px 12px rgba(0,0,0,.14))}.velocity-ribbon-type__text{fill:var(--ribbon-ink);font:700 20px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:2px;text-transform:uppercase}.velocity-ribbon-type__text textPath{animation:velocity-ribbon-flow var(--ribbon-time) linear infinite var(--ribbon-flow)}.velocity-ribbon-type.is-paused .velocity-ribbon-type__text textPath{animation-play-state:paused}@keyframes velocity-ribbon-flow{to{startOffset:100%}}@media(prefers-reduced-motion:reduce){.velocity-ribbon-type__text textPath{animation:none!important}}`}</style>
  </svg>
}
