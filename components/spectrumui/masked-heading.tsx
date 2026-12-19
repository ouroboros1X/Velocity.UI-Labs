"use client"

import * as React from "react"

export interface MaskedHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  text: string
  imageSrc?: string
  colors?: string[]
  level?: 1 | 2 | 3 | 4
  replayKey?: number
}

/** Reveals a moving color mesh or image masked inside each word of a heading. */
export function MaskedHeading({ text, imageSrc, colors = ["#fb7185", "#f97316", "#a855f7", "#38bdf8"], level = 2, replayKey = 0, className = "", ...props }: MaskedHeadingProps) {
  const [visible, setVisible] = React.useState(false)
  const Heading = `h${level}` as const
  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) { setVisible(true); return }
    setVisible(false)
    const frame = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(frame)
  }, [replayKey])
  const fill = imageSrc
    ? `url("${imageSrc}")`
    : `radial-gradient(at 15% 25%, ${colors[0]}, transparent 48%), radial-gradient(at 78% 18%, ${colors[1] ?? colors[0]}, transparent 46%), radial-gradient(at 56% 85%, ${colors[2] ?? colors[0]}, ${colors[3] ?? colors[0]})`
  return <Heading {...props} data-velocity-masked-heading="" className={`flex flex-wrap gap-x-[.28em] gap-y-0.5 ${className}`} aria-label={text}>
    <style>{`@media(prefers-reduced-motion:reduce){[data-velocity-masked-heading] span{transition:none!important;opacity:1!important;clip-path:inset(0)!important;transform:none!important}}`}</style>
    {text.trim().split(/\s+/).map((word, index) => <span key={`${replayKey}-${index}`} aria-hidden="true" className="inline-block bg-clip-text text-transparent" style={{
      backgroundImage: fill,
      backgroundSize: imageSrc ? "cover" : "180% 180%",
      backgroundPosition: `${(index * 29) % 100}% ${50 + (index % 3) * 15}%`,
      opacity: visible ? 1 : 0,
      clipPath: visible ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
      transform: visible ? "translateY(0)" : "translateY(.28em)",
      transition: "clip-path 620ms cubic-bezier(.2,.75,.25,1), transform 620ms ease, opacity 620ms ease",
      transitionDelay: visible ? `${index * 90}ms` : "0ms",
    }}>{word}</span>)}
  </Heading>
}
