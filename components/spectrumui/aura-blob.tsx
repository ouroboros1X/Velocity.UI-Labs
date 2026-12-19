"use client"

import * as React from "react"

export interface AuraBlobProps extends React.HTMLAttributes<HTMLDivElement> {
  colors?: readonly string[]
  layers?: number
  radius?: number
  speed?: number
  stagger?: number
  density?: number
  hueDrift?: number
  pulse?: number
  grain?: number
  interactive?: boolean
  /** Enable stronger pointer-directed shape changes (Gradient Blob behavior). */
  enableCursorMorph?: boolean
  morphIntensity?: number
  size?: number
  rotationSpeed?: number
  autoRotate?: boolean
  breathe?: boolean
  breatheDuration?: number
  breatheDelay?: number
  metallic?: number
  opacity?: number
  parallax?: boolean
  parallaxStrength?: number
  touchEnabled?: boolean
  maxFPS?: number
  pauseWhenOffscreen?: boolean
  paused?: boolean
  quality?: number | "low" | "medium" | "high"
}

/** A soft, layered aura field with warped shells and subtle pointer tilt. */
export function AuraBlob({
  colors = ["#ff5c8a", "#ffbd6f", "#926bff"], layers = 5, radius = 38, speed = 1,
  stagger = 0.11, density = 1, hueDrift = 4, pulse = 0.035, grain = 0.12,
  interactive = true, enableCursorMorph = false, morphIntensity = .5, size = 1, rotationSpeed = 1,
  autoRotate = true, breathe = false, breatheDuration = 2, breatheDelay = .5, metallic = 0,
  opacity = 1, parallax = false, parallaxStrength = .5, touchEnabled = true, maxFPS = 60,
  pauseWhenOffscreen = true, paused = false, quality = 1, className, style, onPointerMove, onPointerLeave, ...props
}: AuraBlobProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const filterId = `velocity-aura-warp-${React.useId().replace(/:/g, "")}`
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 })
  const elapsed = React.useRef(0)
  const palette = colors.length ? colors : ["#ff5c8a", "#ffbd6f", "#926bff"]
  const layerCount = Math.max(1, Math.min(12, Math.round(layers)))
  const qualityValue = typeof quality === "number" ? Math.min(1, Math.max(.2, quality)) : ({ low: .4, medium: .7, high: 1 } as const)[quality]
  React.useEffect(() => {
    const node = host.current
    if (!node) return
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let visible = true, frame = 0, last = 0, lastRender = 0
    const shouldPause = () => paused || motion.matches || speed === 0 || (pauseWhenOffscreen && !visible)
    const syncMotion = () => { node.dataset.motionPaused = String(shouldPause()) }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncMotion()
      if (!shouldPause() && !frame) frame = requestAnimationFrame(tick)
      if (shouldPause() && frame) { cancelAnimationFrame(frame); frame = 0 }
    })
    const tick = (now: number) => {
      if (last) elapsed.current += Math.min(48, now - last)
      last = now
      if (now - lastRender >= 1000 / Math.max(1, Math.min(60, maxFPS))) {
        lastRender = now
        const phase = elapsed.current * 0.001 * speed
        node.querySelectorAll<HTMLElement>(".velocity-aura-blob__shell").forEach((shell, index) => {
          shell.style.setProperty("--pulse-scale", String(1 + Math.sin(phase + index) * pulse))
          shell.style.setProperty("--hue", `${phase * hueDrift}deg`)
        })
      }
      frame = 0
      if (!shouldPause()) frame = requestAnimationFrame(tick)
    }
    syncMotion()
    observer.observe(node)
    if (!shouldPause()) frame = requestAnimationFrame(tick)
    const updateMotion = () => {
      syncMotion()
      if (shouldPause() && frame) { cancelAnimationFrame(frame); frame = 0 }
      else if (!shouldPause() && !frame) frame = requestAnimationFrame(tick)
    }
    motion.addEventListener("change", updateMotion)
    return () => { observer.disconnect(); motion.removeEventListener("change", updateMotion); if (frame) cancelAnimationFrame(frame) }
  }, [paused, speed, pulse, hueDrift, maxFPS, pauseWhenOffscreen])
  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    if ((event.pointerType === "touch" && !touchEnabled) || (!interactive && !enableCursorMorph && !parallax)) return
    const rect = event.currentTarget.getBoundingClientRect()
    setTilt({ x: ((event.clientX - rect.left) / Math.max(1, rect.width) - .5) * 2, y: ((event.clientY - rect.top) / Math.max(1, rect.height) - .5) * 2 })
  }
  const leave = (event: React.PointerEvent<HTMLDivElement>) => { onPointerLeave?.(event); setTilt({ x: 0, y: 0 }) }
  return <div ref={host} data-paused={paused || undefined} data-auto-rotate={autoRotate} data-breathe={breathe} className={["velocity-aura-blob", className].filter(Boolean).join(" ")} onPointerMove={move} onPointerLeave={leave} style={{ "--aura-radius": `${radius}%`, "--aura-density": density, "--aura-grain": grain, "--aura-duration": `${7 / Math.max(.01, Math.abs(speed * rotationSpeed))}s`, "--aura-size": Math.max(.1, size), "--aura-opacity": opacity, "--aura-metallic": Math.max(0, Math.min(1, metallic)), "--aura-breathe-duration": `${Math.max(.2, breatheDuration)}s`, "--aura-breathe-delay": `${Math.max(0, breatheDelay)}s`, "--aura-parallax": Math.max(0, Math.min(1, parallaxStrength)), "--aura-morph-x": `${enableCursorMorph ? tilt.x * morphIntensity * 8 : 0}%`, "--aura-morph-y": `${enableCursorMorph ? tilt.y * morphIntensity * 8 : 0}%`, touchAction: touchEnabled ? "pan-y" : "auto", ...style } as React.CSSProperties} {...props}>
    <svg className="velocity-aura-blob__filter" aria-hidden="true" width="0" height="0"><filter id={filterId}><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves={qualityValue < .6 ? 1 : 2} seed="8"/><feDisplacementMap in="SourceGraphic" scale={25 * qualityValue}/></filter></svg>
    <div className="velocity-aura-blob__field" style={{ filter: `url(#${filterId})`, transform: `rotateX(${-tilt.y * (parallax ? 9 * parallaxStrength : 9)}deg) rotateY(${tilt.x * (parallax ? 12 * parallaxStrength : 12)}deg) scale(var(--aura-size))` }} aria-hidden="true">
      <div className="velocity-aura-blob__motion">
      {Array.from({ length: layerCount }, (_, index) => <span key={index} className="velocity-aura-blob__shell" style={{ "--i": index, "--count": layerCount, "--delay": `${index * stagger}s`, "--color": palette[index % palette.length], "--next-color": palette[(index + 1) % palette.length], "--pulse-scale": 1, "--hue": "0deg" } as React.CSSProperties} />)}
      </div>
    </div>
    <style>{`.velocity-aura-blob{position:relative;display:grid;place-items:center;min-height:280px;overflow:hidden;isolation:isolate;perspective:800px;background:radial-gradient(ellipse at 50% 55%,color-mix(in srgb,var(--aura-ambient,#17151e) 65%,transparent),transparent 68%);touch-action:pan-y;opacity:var(--aura-opacity,1)}.velocity-aura-blob__filter{position:absolute}.velocity-aura-blob__field{position:relative;width:min(calc(var(--aura-radius)*2),420px);aspect-ratio:1;border-radius:50%;transform-style:preserve-3d;transition:transform 180ms ease-out;opacity:1}.velocity-aura-blob__motion{position:absolute;inset:0}.velocity-aura-blob__shell{position:absolute;inset:calc(var(--i)*var(--aura-density)*3.1%);border-radius:47% 53% 62% 38%/44% 42% 58% 56%;background:radial-gradient(ellipse at calc(34% + var(--aura-morph-x,0%)) calc(28% + var(--aura-morph-y,0%)),color-mix(in srgb,var(--color) 94%,white 6%),var(--color) 26%,transparent 68%),radial-gradient(ellipse at 72% 69%,var(--next-color),transparent 66%);opacity:calc(.22 + (1 - var(--i)/var(--count))*.54);filter:blur(calc(2px + var(--i)*1px)) hue-rotate(var(--hue));mix-blend-mode:screen;animation:velocity-aura-morph calc(var(--aura-duration) + var(--i)*.8s) ease-in-out var(--delay) infinite alternate;scale:var(--pulse-scale)}.velocity-aura-blob__shell:after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(135deg,rgba(255,255,255,.75),transparent 35%,rgba(255,255,255,.16) 62%,transparent);opacity:var(--aura-metallic);mix-blend-mode:overlay;pointer-events:none}.velocity-aura-blob__motion:after{content:"";position:absolute;inset:0;border-radius:50%;opacity:var(--aura-grain);background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.65'/%3E%3C/svg%3E");mix-blend-mode:soft-light;pointer-events:none}.velocity-aura-blob[data-breathe="true"] .velocity-aura-blob__motion{animation:velocity-aura-breathe var(--aura-breathe-duration) ease-in-out var(--aura-breathe-delay) infinite alternate}.velocity-aura-blob[data-auto-rotate="false"] .velocity-aura-blob__shell{animation-name:velocity-aura-shape}.velocity-aura-blob[data-motion-paused="true"] .velocity-aura-blob__shell,.velocity-aura-blob[data-motion-paused="true"] .velocity-aura-blob__motion{animation-play-state:paused}@keyframes velocity-aura-breathe{from{transform:scale(.96)}to{transform:scale(1.04)}}@keyframes velocity-aura-shape{0%{border-radius:47% 53% 62% 38%/44% 42% 58% 56%;transform:scale(.92)}50%{border-radius:59% 41% 43% 57%/54% 62% 38% 46%;transform:scale(1.04)}100%{border-radius:42% 58% 52% 48%/62% 39% 61% 38%;transform:scale(.96)}}@keyframes velocity-aura-morph{0%{border-radius:47% 53% 62% 38%/44% 42% 58% 56%;transform:rotate(-12deg) scale(.88)}50%{border-radius:59% 41% 43% 57%/54% 62% 38% 46%;transform:rotate(18deg) scale(1.05)}100%{border-radius:42% 58% 52% 48%/62% 39% 61% 38%;transform:rotate(36deg) scale(.94)}}@media(prefers-reduced-motion:reduce){.velocity-aura-blob__shell,.velocity-aura-blob__motion{animation:none!important}.velocity-aura-blob__field{transition:none}}@media(max-width:600px){.velocity-aura-blob{min-height:220px}}`}</style>
  </div>
}
