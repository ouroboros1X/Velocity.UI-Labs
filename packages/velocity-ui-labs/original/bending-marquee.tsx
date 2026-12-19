"use client"

import * as React from "react"

export interface BendingMarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: string[]
  separator?: string
  duration?: number
  direction?: "left" | "right"
  rows?: number
  bend?: number
  itemGap?: number
  paused?: boolean
  pauseOnHover?: boolean
}

/** A looping typographic strip with subtly folded 3D phrase panels. */
export function BendingMarquee({
  items = ["Design with intent", "Build with care", "Ship with confidence"],
  separator = "✳",
  duration = 24,
  direction = "left",
  rows = 1,
  bend = 24,
  itemGap = 26,
  paused = false,
  pauseOnHover = true,
  className,
  style,
  ...props
}: BendingMarqueeProps) {
  const phrases = items.length ? items : [""]
  const rowCount = Math.max(1, Math.min(3, Math.floor(rows)))
  const folds = Math.max(-65, Math.min(65, bend))
  return <div className={["velocity-bending-marquee", paused ? "is-paused" : "", pauseOnHover ? "pause-on-hover" : "", className].filter(Boolean).join(" ")} style={{ "--marquee-time": `${Math.max(8, duration)}s`, "--marquee-gap": `${Math.max(8, itemGap)}px`, "--marquee-fold": `${folds}deg`, ...style } as React.CSSProperties} {...props}>
    {Array.from({ length: rowCount }, (_, row) => <div key={row} className="velocity-bending-marquee__row" aria-label={row === 0 ? phrases.join(` ${separator} `) : undefined}>
      <div className="velocity-bending-marquee__track" aria-hidden={row > 0} style={{ animationDirection: direction === "right" ? "reverse" : "normal", animationDelay: `${row * -3.1}s` }}>
        {[0, 1, 2, 3].map(copy => <span className="velocity-bending-marquee__group" key={copy} aria-hidden={copy > 0 || row > 0}>
          {phrases.map((phrase, index) => {
            const angle = ((index % 5) - 2) * folds / 4
            return <React.Fragment key={`${index}-${phrase}`}>
              <span className="velocity-bending-marquee__phrase" style={{ transform: `rotateY(${angle}deg) translateZ(8px)` }}>{phrase}</span>
              <span className="velocity-bending-marquee__separator" aria-hidden="true">{separator}</span>
            </React.Fragment>
          })}
        </span>)}
      </div>
    </div>)}
    <style>{`.velocity-bending-marquee{display:grid;gap:clamp(10px,2vw,22px);overflow:hidden;perspective:900px;transform-style:preserve-3d}.velocity-bending-marquee__row{overflow:hidden;position:relative;white-space:nowrap;transform-style:preserve-3d}.velocity-bending-marquee__track{display:flex;width:max-content;animation:velocity-marquee-scroll var(--marquee-time) linear infinite;will-change:transform}.velocity-bending-marquee.is-paused .velocity-bending-marquee__track,.velocity-bending-marquee.pause-on-hover:hover .velocity-bending-marquee__track{animation-play-state:paused}.velocity-bending-marquee__group{display:flex;align-items:center;gap:var(--marquee-gap);padding-right:var(--marquee-gap);transform-style:preserve-3d}.velocity-bending-marquee__phrase{display:inline-block;transform-origin:center center;backface-visibility:hidden}.velocity-bending-marquee__separator{opacity:.55;color:var(--velocity-marquee-accent,currentColor)}@keyframes velocity-marquee-scroll{to{transform:translateX(-50%)}}@media(prefers-reduced-motion:reduce){.velocity-bending-marquee__track{animation:none!important;transform:none!important}}`}</style>
  </div>
}
