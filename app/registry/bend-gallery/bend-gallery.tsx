"use client"

import * as React from "react"

export type BendGalleryImage = string | { src: string; alt?: string }
export interface BendGalleryProps extends React.HTMLAttributes<HTMLDivElement> {
  images: BendGalleryImage[]; infinite?: boolean; itemWidth?: number; aspectRatio?: number; gap?: number; borderRadius?: number; grayscale?: number
  perspective?: number; bendAngle?: number; bendCurve?: number; depth?: number; depthFocus?: number; lift?: number; fade?: number; fadeCurve?: number
  snap?: boolean; wheelSpeed?: number; dragSpeed?: number; autoScroll?: number; pauseOnHover?: boolean; vignette?: boolean; vignetteColor?: string
  fadeColor?: string; backgroundColor?: string; ariaLabel?: string; onIndexChange?: (index: number) => void; children?: React.ReactNode
}

/** A vertical image column whose tiles bend, recede and fade as they pass the center. */
export function BendGallery({
  images, infinite = true, itemWidth = 300, aspectRatio = .8, gap = 24, borderRadius = 12, grayscale = .2, perspective = 900,
  bendAngle = 64, bendCurve = .72, depth = 260, depthFocus = 1.8, lift = 18, fade = .72, fadeCurve = 2.2, snap = true,
  wheelSpeed = 1, dragSpeed = 1, autoScroll = 0, pauseOnHover = true, vignette = true, vignetteColor = "rgba(0,0,0,.36)",
  fadeColor = "#09090b", backgroundColor = "transparent", ariaLabel = "Bending image gallery", children, className, style, onIndexChange,
  onScroll: userOnScroll, onWheel: userOnWheel, onPointerDown: userOnPointerDown, onPointerMove: userOnPointerMove, onPointerUp: userOnPointerUp,
  onPointerCancel: userOnPointerCancel, onPointerEnter: userOnPointerEnter, onPointerLeave: userOnPointerLeave, onKeyDown: userOnKeyDown, ...props
}: BendGalleryProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const list = React.useRef<HTMLDivElement>(null)
  const frame = React.useRef(0)
  const settle = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const previous = React.useRef(-1)
  const pointer = React.useRef<{ y: number; last: number; time: number; moved: boolean } | null>(null)
  const hovered = React.useRef(false)
  const lastTime = React.useRef(0)
  const reduced = React.useRef(false)
  const onIndexChangeRef = React.useRef(onIndexChange)
  onIndexChangeRef.current = onIndexChange
  const [ready, setReady] = React.useState(false)
  const [motionReduced, setMotionReduced] = React.useState(false)
  const safeImages = images.map((image, i) => typeof image === "string" ? { src: image, alt: `Gallery image ${i + 1}` } : { ...image, alt: image.alt ?? `Gallery image ${i + 1}` })
  const copies = infinite ? [...safeImages, ...safeImages, ...safeImages] : safeImages
  const scrollTarget = (element: HTMLElement, behavior: ScrollBehavior = "smooth") => {
    const host = root.current
    if (!host) return
    const center = element.offsetTop + element.offsetHeight / 2
    host.scrollTo({ top: center - host.clientHeight / 2, behavior: reduced.current ? "instant" : behavior })
  }
  const update = React.useCallback(() => {
    frame.current = 0
    const host = root.current, track = list.current
    if (!host || !track || !safeImages.length) return
    const center = host.scrollTop + host.clientHeight / 2
    let closest = 0, minDistance = Infinity
    track.querySelectorAll<HTMLElement>("[data-bend-item]").forEach((tile, i) => {
      const middle = tile.offsetTop + tile.offsetHeight / 2
      const delta = middle - center, normalized = Math.min(1.8, Math.abs(delta) / Math.max(1, host.clientHeight * .58))
      const curve = Math.pow(normalized, Math.max(.1, bendCurve)), sign = Math.sign(delta)
      tile.style.setProperty("--bend-angle", `${-sign * bendAngle * curve}deg`)
      tile.style.setProperty("--bend-depth", `${-depth * Math.exp(-Math.pow(normalized * depthFocus, 2))}px`)
      tile.style.setProperty("--bend-lift", `${-Math.min(lift, host.clientHeight * .2) * curve}px`)
      tile.style.setProperty("--bend-opacity", String(Math.max(.08, 1 - fade * Math.pow(Math.min(1, normalized), Math.max(.1, fadeCurve)))))
      tile.style.setProperty("--bend-gray", String(Math.max(0, Math.min(1, grayscale * Math.pow(Math.min(1, normalized), .7)))))
      tile.style.setProperty("--bend-flex", String(1 + Math.min(.25, Math.abs(delta / Math.max(1, host.clientHeight)) * .12)))
      const distance = Math.abs(delta)
      if (distance < minDistance) { minDistance = distance; closest = i }
    })
    const logical = safeImages.length ? closest % safeImages.length : 0
    if (logical !== previous.current) { previous.current = logical; onIndexChangeRef.current?.(logical) }
    if (infinite) {
      const third = track.scrollHeight / 3
      if (host.scrollTop < third * .18) host.scrollTop += third
      else if (host.scrollTop > third * 1.82) host.scrollTop -= third
    }
  }, [safeImages.length, bendAngle, bendCurve, depth, depthFocus, lift, fade, fadeCurve, grayscale, infinite])
  const requestUpdate = React.useCallback(() => { if (!frame.current) frame.current = requestAnimationFrame(update) }, [update])
  React.useLayoutEffect(() => {
    const host = root.current
    if (!host) return
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    reduced.current = motion.matches
    const setMotion = () => { reduced.current = motion.matches; setMotionReduced(motion.matches) }
    motion.addEventListener("change", setMotion)
    if (infinite && list.current) host.scrollTop = list.current.scrollHeight / 3
    else if (list.current?.firstElementChild) scrollTarget(list.current.firstElementChild as HTMLElement, "instant")
    setMotionReduced(motion.matches); setReady(true); requestUpdate()
    return () => { motion.removeEventListener("change", setMotion); cancelAnimationFrame(frame.current); if (settle.current) clearTimeout(settle.current) }
  }, [infinite, safeImages.length])
  React.useLayoutEffect(() => { const host=root.current;if(!host)return;const resize=new ResizeObserver(requestUpdate);resize.observe(host);requestUpdate();return()=>{resize.disconnect();cancelAnimationFrame(frame.current)} }, [requestUpdate])
  React.useEffect(() => {
    if (!autoScroll || motionReduced || !ready) return
    let raf = 0
    const move = (now: number) => {
      raf = 0
      const host = root.current
      if (!host) return
      const dt = Math.min(50, now - (lastTime.current || now)); lastTime.current = now
      if (!(pauseOnHover && hovered.current)) { host.scrollTop += autoScroll * dt / 1000; requestUpdate() }
      raf = requestAnimationFrame(move)
    }
    raf = requestAnimationFrame(move)
    return () => cancelAnimationFrame(raf)
  }, [autoScroll, motionReduced, pauseOnHover, ready, requestUpdate])
  const onScroll = (event?: React.UIEvent<HTMLDivElement>) => { if (event) userOnScroll?.(event); requestUpdate(); if (settle.current) clearTimeout(settle.current); if (snap) settle.current = setTimeout(() => { const track = list.current, host = root.current; if (!track || !host) return; let nearest: HTMLElement | null = null, distance = Infinity; track.querySelectorAll<HTMLElement>("[data-bend-item]").forEach(tile => { const d = Math.abs(tile.offsetTop + tile.offsetHeight / 2 - (host.scrollTop + host.clientHeight / 2)); if (d < distance) { distance = d; nearest = tile } }); if (nearest) scrollTarget(nearest) }, 130) }
  const onWheel = (event: React.WheelEvent<HTMLDivElement>) => { userOnWheel?.(event); if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) { event.preventDefault(); const host = root.current; if (host) { host.scrollTop += event.deltaY * wheelSpeed; onScroll() } } }
  const onDown = (event: React.PointerEvent<HTMLDivElement>) => { userOnPointerDown?.(event); if (event.button !== 0 || event.pointerType === "touch") return; pointer.current = { y: event.clientY, last: event.clientY, time: performance.now(), moved: false }; event.currentTarget.setPointerCapture(event.pointerId) }
  const onMove = (event: React.PointerEvent<HTMLDivElement>) => { userOnPointerMove?.(event); const p = pointer.current, host = root.current; if (!p || !host) return; const dy = event.clientY - p.last; if (Math.abs(event.clientY - p.y) > 5) p.moved = true; p.last = event.clientY; host.scrollTop -= dy * dragSpeed; requestUpdate() }
  const onUp = (event: React.PointerEvent<HTMLDivElement>) => { userOnPointerUp?.(event); const p = pointer.current, host = root.current; pointer.current = null; if (!p || !host || !snap) return; const speed = (p.last - p.y) / Math.max(1, performance.now() - p.time); if (Math.abs(speed) > .35) host.scrollTop -= speed * 180; onScroll() }
  return <div ref={root} className={`velocity-bend-gallery ${className ?? ""}`} style={{ background: backgroundColor, "--bend-perspective": `${Math.max(200, perspective)}px`, "--bend-aspect": aspectRatio, "--bend-width": `${Math.max(120, itemWidth)}px`, "--bend-gap": `${gap}px`, "--bend-radius": `${borderRadius}px`, "--bend-fade-color": fadeColor, "--bend-vignette": vignetteColor, ...style } as React.CSSProperties} role="region" aria-label={ariaLabel} tabIndex={0} onScroll={onScroll} onWheel={onWheel} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={event => { userOnPointerCancel?.(event); pointer.current = null }} onPointerEnter={event => { userOnPointerEnter?.(event); hovered.current = true }} onPointerLeave={event => { userOnPointerLeave?.(event); hovered.current = false; pointer.current = null }} onKeyDown={event => { userOnKeyDown?.(event); if (event.key === "ArrowDown" || event.key === "PageDown") { event.preventDefault(); root.current && (root.current.scrollTop += root.current.clientHeight * .72) } if (event.key === "ArrowUp" || event.key === "PageUp") { event.preventDefault(); root.current && (root.current.scrollTop -= root.current.clientHeight * .72) } }} {...props}>
    <div ref={list} className="velocity-bend-gallery__track">{copies.map((image, index) => <div key={`${image.src}-${index}`} data-bend-item="" className="velocity-bend-gallery__tile"><img src={image.src} alt={index >= safeImages.length && infinite ? "" : image.alt} loading={index < safeImages.length ? "eager" : "lazy"} draggable={false} /></div>)}</div>
    {vignette && <div className="velocity-bend-gallery__vignette" aria-hidden="true" />}{children && <div className="velocity-bend-gallery__content">{children}</div>}
    <style>{`.velocity-bend-gallery{position:relative;width:100%;height:min(76vh,680px);min-height:360px;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;perspective:var(--bend-perspective);touch-action:pan-y;cursor:grab;user-select:none}.velocity-bend-gallery::-webkit-scrollbar{display:none}.velocity-bend-gallery:active{cursor:grabbing}.velocity-bend-gallery:focus-visible{outline:2px solid #ff805d;outline-offset:-2px}.velocity-bend-gallery__track{display:flex;min-height:100%;flex-direction:column;align-items:center;justify-content:center;gap:var(--bend-gap);padding:45vh 20px;transform-style:preserve-3d;pointer-events:none}.velocity-bend-gallery__tile{position:relative;width:min(100%,var(--bend-width));aspect-ratio:var(--bend-aspect);flex:none;overflow:hidden;border-radius:var(--bend-radius);opacity:var(--bend-opacity,1);transform:rotateX(var(--bend-angle,0deg)) translateY(var(--bend-lift,0px)) translateZ(var(--bend-depth,0px)) scaleY(var(--bend-flex,1));transform-origin:center;filter:grayscale(var(--bend-gray,0));transition:filter .2s;box-shadow:0 18px 42px #0003}.velocity-bend-gallery__tile img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}.velocity-bend-gallery__vignette{position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(to bottom,var(--bend-vignette),transparent 24%,transparent 76%,var(--bend-vignette))}.velocity-bend-gallery__content{position:absolute;inset:0;z-index:3;display:grid;place-items:center;pointer-events:none}.velocity-bend-gallery__content>*{pointer-events:auto}@media(prefers-reduced-motion:reduce){.velocity-bend-gallery__tile{transition:none!important}}`}</style>
  </div>
}
