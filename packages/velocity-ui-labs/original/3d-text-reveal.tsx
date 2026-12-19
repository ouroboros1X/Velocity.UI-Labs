"use client"

import * as React from "react"

export interface ThreeDTextRevealProps extends React.HTMLAttributes<HTMLElement> {
  items?: string[]
  textClassName?: string
  scrollDistance?: string
  perspective?: number
  radiusOffset?: number
  startRotation?: number
  endRotation?: number
  fontSize?: string
  fontWeight?: number | string
}

const DEFAULT_REVEAL_ITEMS = ["Explore", "The", "Future", "Of", "Design"]

/** Scroll through a responsive text cylinder with low-cost CSS 3D transforms. */
export function ThreeDTextReveal({
  items = DEFAULT_REVEAL_ITEMS,
  textClassName,
  scrollDistance = "300vh",
  perspective = 1000,
  radiusOffset = .4,
  startRotation = -80,
  endRotation = 270,
  fontSize = "clamp(3rem, 9vw, 7rem)",
  fontWeight = 900,
  className,
  style,
  ...props
}: ThreeDTextRevealProps) {
  const root = React.useRef<HTMLElement>(null)
  const frame = React.useRef<number | null>(null)
  const [reduced, setReduced] = React.useState(false)
  const lines = items.length ? items : [""]
  const safeDistance = /^\s*\d+(?:\.\d+)?(?:vh|px)\s*$/.test(scrollDistance) ? scrollDistance.trim() : "300vh"
  const safePerspective = Math.max(200, perspective)
  const radius = `calc(1em * ${Math.max(.1, Math.min(1, radiusOffset)) * Math.max(1, lines.length / 5)})`

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  React.useEffect(() => {
    if (!root.current || reduced) {
      root.current?.style.setProperty("--cylinder-angle", "0deg")
      return
    }
    const node = root.current
    let pending = false
    const update = () => {
      pending = false
      const rect = node.getBoundingClientRect()
      const travel = Math.max(1, node.offsetHeight - window.innerHeight)
      const progress = Math.min(1, Math.max(0, -rect.top / travel))
      node.style.setProperty("--cylinder-angle", `${startRotation + (endRotation - startRotation) * progress}deg`)
    }
    const onScroll = () => {
      if (pending) return
      pending = true
      frame.current = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame.current !== null) window.cancelAnimationFrame(frame.current)
    }
  }, [endRotation, reduced, startRotation])

  return <section
    ref={root}
    className={["velocity-3d-text-reveal", className].filter(Boolean).join(" ")}
    style={{
      height: reduced ? "100vh" : `calc(100vh + ${safeDistance})`,
      perspective: `${safePerspective}px`,
      "--cylinder-angle": `${startRotation}deg`,
      ...style,
    } as React.CSSProperties}
    {...props}
  >
    <div className="velocity-3d-text-reveal__sticky">
      <div className="velocity-3d-text-reveal__cylinder" style={{ "--cylinder-radius": radius } as React.CSSProperties} aria-hidden="true">
        {lines.map((line, index) => <div key={`${index}-${line}`} className={["velocity-3d-text-reveal__line", textClassName].filter(Boolean).join(" ")} style={{
          transform: `rotateX(${(360 / lines.length) * index}deg) translateZ(${radius})`,
          fontSize,
          fontWeight,
        }}>{line}</div>)}
      </div>
      <ol className="velocity-3d-text-reveal__sr">{lines.map((line, index) => <li key={`${index}-${line}`}>{line}</li>)}</ol>
    </div>
    <style>{`.velocity-3d-text-reveal{position:relative;display:block;overflow:clip}.velocity-3d-text-reveal__sticky{position:sticky;top:0;height:100vh;display:grid;place-items:center;overflow:hidden}.velocity-3d-text-reveal__cylinder{position:relative;width:100%;height:min(80vh,800px);transform-style:preserve-3d;transform:rotateX(var(--cylinder-angle));will-change:transform}.velocity-3d-text-reveal__line{position:absolute;inset:50% 0 auto;display:block;text-align:center;line-height:1.05;backface-visibility:hidden;transform-style:preserve-3d;color:inherit}.velocity-3d-text-reveal__sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}@media(prefers-reduced-motion:reduce){.velocity-3d-text-reveal__cylinder{will-change:auto}}`}</style>
  </section>
}
