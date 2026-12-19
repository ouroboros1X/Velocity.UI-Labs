"use client"

import * as React from "react"

export interface TextCubeProps extends React.HTMLAttributes<HTMLDivElement> {
  word?: string
  fill?: "word" | "letters" | "random"
  charset?: string
  density?: number
  cubeSize?: number
  fontSize?: number
  fontWeight?: number
  color?: string
  accentColor?: string
  perspective?: number
  interactive?: boolean
  paused?: boolean
  rotationSpeed?: number
}

/** A rotating CSS cube whose six faces are tiled with readable or scrambled text. */
export function TextCube({
  word = "x",
  fill = "word",
  charset = "abcdefghijklmnopqrstuvwxyz0123456789",
  density = 36,
  cubeSize = 280,
  fontSize = 16,
  fontWeight = 500,
  color = "currentColor",
  accentColor = "#f97316",
  perspective = 700,
  interactive = true,
  paused = false,
  rotationSpeed = 28,
  className,
  style,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerLeave,
  ...props
}: TextCubeProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const count = Math.max(9, Math.min(64, Math.floor(density)))
  const grid = Math.ceil(Math.sqrt(count))
  const side = Math.max(120, Math.min(600, cubeSize))
  const seedText = word || "x"
  const glyphs = Array.from({ length: grid * grid }, (_, index) => {
    if (fill === "word") return seedText
    if (fill === "letters") return seedText[index % seedText.length]
    const seed = (index * 9301 + 49297) % 233280
    return charset[Math.floor(seed / 233280 * charset.length)] || "·"
  })
  const setAngle = (x: number, y: number) => {
    root.current?.style.setProperty("--cube-x", `${x}deg`)
    root.current?.style.setProperty("--cube-y", `${y}deg`)
  }
  const down = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event)
  }
  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    if (!interactive || paused || event.pointerType === "touch" || event.defaultPrevented) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / Math.max(1, bounds.width) * 2 - 1
    const y = (event.clientY - bounds.top) / Math.max(1, bounds.height) * 2 - 1
    setAngle(x * 32, -y * 28)
  }
  const up = (event: React.PointerEvent<HTMLDivElement>) => { onPointerUp?.(event) }
  const leave = (event: React.PointerEvent<HTMLDivElement>) => { onPointerLeave?.(event); if (!event.defaultPrevented) setAngle(0, 0) }
  const faces = ["front", "back", "right", "left", "top", "bottom"] as const
  return <div ref={root} className={["velocity-text-cube", paused ? "is-paused" : "", interactive ? "is-interactive" : "", className].filter(Boolean).join(" ")} role="img" aria-label={`Text cube filled with ${seedText}`}
    onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={leave}
    style={{ "--cube-size": `${side}px`, "--cube-half": `${side * .36}px`, "--cube-perspective": `${Math.max(300, perspective)}px`, "--cube-font": `${Math.max(8, fontSize)}px`, "--cube-weight": fontWeight, "--cube-color": color, "--cube-accent": accentColor, "--cube-duration": `${Math.max(.08, Math.min(1, 80 / Math.max(1, rotationSpeed)))}s`, ...style } as React.CSSProperties} {...props}>
    <div className="velocity-text-cube__stage" aria-hidden="true">
      <div className="velocity-text-cube__solid">{faces.map((face, faceIndex) => <div key={face} className={`velocity-text-cube__face is-${face}`}>
        <div className="velocity-text-cube__grid" style={{ gridTemplateColumns: `repeat(${grid},minmax(0,1fr))` }}>
          {glyphs.map((glyph, index) => <span key={index} className="velocity-text-cube__glyph" style={{ opacity: .34 + ((faceIndex * 7 + index * 3) % 10) / 16 }}>{glyph}</span>)}
        </div>
      </div>)}</div>
    </div>
    <style>{`.velocity-text-cube{width:min(100%,var(--cube-size));aspect-ratio:1;margin-inline:auto;perspective:var(--cube-perspective);touch-action:pan-y;display:grid;place-items:center}.velocity-text-cube.is-interactive{cursor:grab}.velocity-text-cube.is-interactive:active{cursor:grabbing}.velocity-text-cube__stage{width:100%;height:100%;display:grid;place-items:center}.velocity-text-cube__solid{position:relative;width:72%;height:72%;transform-style:preserve-3d;transform:rotateX(var(--cube-y,0deg)) rotateY(var(--cube-x,0deg));transition:transform var(--cube-duration) ease-out}.velocity-text-cube__face{position:absolute;inset:0;display:grid;place-items:center;overflow:hidden;backface-visibility:hidden;background:color-mix(in srgb,var(--cube-accent) 5%,transparent);border:1px solid color-mix(in srgb,var(--cube-accent) 42%,currentColor);box-shadow:inset 0 0 26px color-mix(in srgb,var(--cube-accent) 16%,transparent)}.velocity-text-cube__face.is-front{transform:translateZ(var(--cube-half))}.velocity-text-cube__face.is-back{transform:rotateY(180deg) translateZ(var(--cube-half))}.velocity-text-cube__face.is-right{transform:rotateY(90deg) translateZ(var(--cube-half))}.velocity-text-cube__face.is-left{transform:rotateY(-90deg) translateZ(var(--cube-half))}.velocity-text-cube__face.is-top{transform:rotateX(90deg) translateZ(var(--cube-half))}.velocity-text-cube__face.is-bottom{transform:rotateX(-90deg) translateZ(var(--cube-half))}.velocity-text-cube__grid{width:100%;height:100%;display:grid;align-items:center;justify-items:center;padding:5%;color:var(--cube-color);font:var(--cube-weight) var(--cube-font)/1 ui-monospace,monospace;overflow:hidden}.velocity-text-cube__glyph{max-width:100%;overflow:hidden;text-shadow:0 0 12px color-mix(in srgb,var(--cube-accent) 40%,transparent)}@media(prefers-reduced-motion:reduce){.velocity-text-cube__solid{animation:none!important;transition:none!important;transform:none!important}}`}</style>
  </div>
}
