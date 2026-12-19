"use client"

import * as React from "react"

export interface BendingMarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: string[]
  images?: { src: string; alt: string }[]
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
  images = [],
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
  const rowCount = Math.max(1, Math.min(images.length || 3, 3, Math.floor(rows)))
  const folds = Math.max(-65, Math.min(65, bend))
  if (images.length) {
    return (
      <div
        {...props}
        className={["velocity-drift-tiles", paused ? "is-paused" : "", pauseOnHover ? "pause-on-hover" : "", className].filter(Boolean).join(" ")}
        style={{ "--tile-gap": `${Math.max(8, itemGap)}px`, "--tile-bend": `${folds / 3}deg`, ...style } as React.CSSProperties}
      >
        {Array.from({ length: rowCount }, (_, row) => {
          const tiles = images.filter((_, index) => index % rowCount === row)
          const repetitions = Math.ceil(4 / tiles.length)
          const repeated = Array.from({ length: repetitions }, () => tiles).flat()
          const reverse = (row % 2 === 1) !== (direction === "right")
          return (
            <div className="velocity-drift-tiles__row" key={row}>
              <div className="velocity-drift-tiles__track" style={{
                animationDuration: `${Math.max(8, duration) * (1 + row * .12)}s`,
                animationDirection: reverse ? "reverse" : "normal",
              }}>
                {[0, 1].map(copy => (
                  <div className="velocity-drift-tiles__group" key={copy} aria-hidden={copy > 0 || undefined}>
                    {repeated.map((tile, index) => (
                      <img
                        className="velocity-drift-tiles__image"
                        key={index}
                        src={tile.src}
                        alt={copy === 0 && index < tiles.length ? tile.alt : ""}
                        aria-hidden={copy > 0 || index >= tiles.length || undefined}
                        draggable={false}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
        <style>{`
          .velocity-drift-tiles { display:grid; min-width:0; gap:var(--tile-gap) }
          .velocity-drift-tiles__row { overflow:hidden; container-type:inline-size }
          .velocity-drift-tiles__track { display:flex; width:max-content; animation:velocity-drift-tiles linear infinite }
          .velocity-drift-tiles__group { display:flex; flex:none; gap:var(--tile-gap); padding:12px var(--tile-gap) 12px 0; perspective:650px }
          .velocity-drift-tiles__image { flex:none; width:max(26cqw,100px); aspect-ratio:4/3; object-fit:cover; border-radius:12px; transform:rotateY(var(--tile-bend)); transition:transform .25s }
          .velocity-drift-tiles__image:hover { transform:translateY(-8px) rotateY(0deg) }
          .velocity-drift-tiles.is-paused .velocity-drift-tiles__track,.velocity-drift-tiles.pause-on-hover:hover .velocity-drift-tiles__track { animation-play-state:paused }
          @keyframes velocity-drift-tiles { to { transform:translateX(-50%) } }
          @media(prefers-reduced-motion:reduce) {
            .velocity-drift-tiles__track { width:auto; animation:none }
            .velocity-drift-tiles__group { width:100%; flex-wrap:wrap }
            .velocity-drift-tiles__group[aria-hidden="true"],.velocity-drift-tiles__image[aria-hidden="true"] { display:none }
            .velocity-drift-tiles__image,.velocity-drift-tiles__image:hover { transition:none; transform:none }
          }
        `}</style>
      </div>
    )
  }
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
