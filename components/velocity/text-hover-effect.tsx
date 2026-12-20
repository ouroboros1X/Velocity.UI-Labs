"use client"

import { useState, type CSSProperties, type PointerEvent } from "react"

export type TextHoverEffectProps = {
  text?: string
  colors?: [string, string]
  className?: string
}

export function TextHoverEffect({ text = "VELOCITY", colors = ["#ff9b54", "#57b9eb"], className = "" }: TextHoverEffectProps) {
  const [point, setPoint] = useState({ x: 50, y: 50, active: false })
  function track(event: PointerEvent<HTMLSpanElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    setPoint({ x: (event.clientX - box.left) / box.width * 100, y: (event.clientY - box.top) / box.height * 100, active: true })
  }
  const style = {
    "--v-text-a": colors[0], "--v-text-b": colors[1],
    "--v-text-x": point.x + "%", "--v-text-y": point.y + "%",
    "--v-text-opacity": point.active ? 1 : 0,
  } as CSSProperties
  return (
    <span className={"velocity-text-hover " + className} style={style} tabIndex={0}
      onPointerMove={track} onPointerLeave={() => setPoint(p => ({ ...p, active: false }))}
      onFocus={() => setPoint(p => ({ ...p, active: true }))} onBlur={() => setPoint(p => ({ ...p, active: false }))}>
      <span>{text}</span><span aria-hidden="true">{text}</span>
      <style>{`
        .velocity-text-hover { position:relative; display:inline-block; max-width:100%; font-size:clamp(2rem,9vw,6rem); font-weight:800; line-height:1.1; letter-spacing:-.055em; }
        .velocity-text-hover > span:first-child { color:transparent; -webkit-text-stroke:1px #777; }
        .velocity-text-hover > span:nth-child(2) { position:absolute; inset:0; pointer-events:none; color:transparent; background:radial-gradient(ellipse at var(--v-text-x) var(--v-text-y),var(--v-text-a),var(--v-text-b) 35%,transparent 70%); background-clip:text; -webkit-background-clip:text; opacity:var(--v-text-opacity); transition:opacity .25s ease; }
        .velocity-text-hover:focus-visible { outline:2px solid currentColor; outline-offset:5px; }
        @media(prefers-reduced-motion:reduce) { .velocity-text-hover > span:nth-child(2) { transition:none; } }
      `}</style>
    </span>
  )
}

export default TextHoverEffect
