"use client"

import { useState, type CSSProperties, type PointerEvent } from "react"

export type HoverBorderGradientProps = {
  children?: React.ReactNode
  colors?: [string, string]
  className?: string
  onClick?: () => void
}

export function HoverBorderGradient({
  children = "Explore Velocity",
  colors = ["#ff9b54", "#5bc8b3"],
  className = "",
  onClick,
}: HoverBorderGradientProps) {
  const [position, setPosition] = useState({ x: 50, y: 50 })
  function track(event: PointerEvent<HTMLButtonElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    setPosition({ x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100 })
  }
  const style = {
    "--v-border-a": colors[0],
    "--v-border-b": colors[1],
    "--v-border-x": position.x + "%",
    "--v-border-y": position.y + "%",
  } as CSSProperties
  return (
    <button type="button" className={"velocity-hover-border " + className} style={style}
      onPointerMove={track} onPointerLeave={() => setPosition({ x: 50, y: 50 })} onClick={onClick}>
      <span>{children}</span>
      <style>{`
        .velocity-hover-border { position:relative; isolation:isolate; border:1px solid #454545; border-radius:999px; padding:1px; color:#f5f5f5; background:#242424; cursor:pointer; font:inherit; }
        .velocity-hover-border::before { content:""; position:absolute; inset:-1px; border-radius:inherit; z-index:-1; background:radial-gradient(100px circle at var(--v-border-x) var(--v-border-y),var(--v-border-a),var(--v-border-b) 38%,transparent 75%); opacity:0; transition:opacity .2s ease; }
        .velocity-hover-border:hover::before,.velocity-hover-border:focus-visible::before { opacity:1; }
        .velocity-hover-border > span { display:block; border-radius:inherit; background:#111; padding:.75rem 1.35rem; }
        .velocity-hover-border:focus-visible { outline:2px solid var(--v-border-a); outline-offset:4px; }
        @media(prefers-reduced-motion:reduce) { .velocity-hover-border::before { transition:none; } }
      `}</style>
    </button>
  )
}

export default HoverBorderGradient
