"use client"

import * as React from "react"

export type BendGalleryImage = string | { src: string; alt?: string }
export interface BendGalleryProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "vertical" | "horizontal"
  edgeGlass?: boolean
  images: BendGalleryImage[]; infinite?: boolean; itemWidth?: number; aspectRatio?: number; gap?: number; borderRadius?: number; grayscale?: number
  perspective?: number; bendAngle?: number; bendCurve?: number; depth?: number; depthFocus?: number; lift?: number; fade?: number; fadeCurve?: number
  snap?: boolean; wheelSpeed?: number; dragSpeed?: number; autoScroll?: number; pauseOnHover?: boolean; vignette?: boolean; vignetteColor?: string
  fadeColor?: string; backgroundColor?: string; ariaLabel?: string; onIndexChange?: (index: number) => void; children?: React.ReactNode
}

/** A looping image rail with distance-based perspective and optional glass edges. */
export function BendGallery({
  images, orientation = "vertical", edgeGlass = false, infinite = true, itemWidth = 300, aspectRatio = .8, gap = 24, borderRadius = 12, grayscale = .2, perspective = 900,
  bendAngle = 64, bendCurve = .72, depth = 260, depthFocus = 1.8, lift = 18, fade = .72, fadeCurve = 2.2, snap = true,
  wheelSpeed = 1, dragSpeed = 1, autoScroll = 0, pauseOnHover = true, vignette = true, vignetteColor = "rgba(0,0,0,.36)",
  fadeColor = "#09090b", backgroundColor = "transparent", ariaLabel = "Bending image gallery", children, className, style, onIndexChange,
  onScroll: userOnScroll, onWheel: userOnWheel, onPointerDown: userOnPointerDown, onPointerMove: userOnPointerMove, onPointerUp: userOnPointerUp,
  onPointerCancel: userOnPointerCancel, onPointerEnter: userOnPointerEnter, onPointerLeave: userOnPointerLeave, onKeyDown: userOnKeyDown, ...props
}: BendGalleryProps) {
  const horizontal = orientation === "horizontal"
  const root = React.useRef<HTMLDivElement>(null)
  const list = React.useRef<HTMLDivElement>(null)
  const frame = React.useRef(0)
  const settle = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const previous = React.useRef(-1)
  const pointer = React.useRef<{ id: number; start: number; last: number; time: number } | null>(null)
  const hovered = React.useRef(false)
  const lastTime = React.useRef(0)
  const reduced = React.useRef(false)
  const onIndexChangeRef = React.useRef(onIndexChange)
  onIndexChangeRef.current = onIndexChange
  const [ready, setReady] = React.useState(false)
  const [motionReduced, setMotionReduced] = React.useState(false)
  const safeImages = images.map((image, i) => typeof image === "string" ? { src: image, alt: `Gallery image ${i + 1}` } : { ...image, alt: image.alt ?? `Gallery image ${i + 1}` })
  const loop = infinite && safeImages.length > 1
  const copies = loop ? [...safeImages, ...safeImages, ...safeImages] : safeImages
  const readScroll = (host: HTMLElement) => horizontal ? host.scrollLeft : host.scrollTop
  const viewportSize = (host: HTMLElement) => horizontal ? host.clientWidth : host.clientHeight
  const tileCenter = (tile: HTMLElement) => horizontal
    ? tile.offsetLeft + tile.offsetWidth / 2
    : tile.offsetTop + tile.offsetHeight / 2
  const scrollTo = (host: HTMLElement, value: number, behavior: ScrollBehavior = "instant") => {
    host.scrollTo(horizontal ? { left: value, behavior } : { top: value, behavior })
  }
  const scrollTarget = (element: HTMLElement, behavior: ScrollBehavior = "smooth") => {
    const host = root.current
    if (host) scrollTo(host, tileCenter(element) - viewportSize(host) / 2, reduced.current ? "instant" : behavior)
  }
  const update = React.useCallback(() => {
    frame.current = 0
    const host = root.current, track = list.current
    if (!host || !track || !safeImages.length) return
    const viewport = viewportSize(host)
    const tiles = track.querySelectorAll<HTMLElement>("[data-bend-item]")
    let center = readScroll(host) + viewport / 2
    if (loop) {
      const first = tileCenter(tiles[0])
      const middle = tileCenter(tiles[safeImages.length])
      const period = middle - first
      if (period > 0 && (center < middle - period / 2 || center >= middle + period * 1.5)) {
        center = middle + ((center - middle) % period + period) % period
        scrollTo(host, center - viewport / 2)
      }
    }
    let closest = 0
    let minDistance = Infinity
    tiles.forEach((tile, i) => {
      const delta = tileCenter(tile) - center
      const normalized = Math.min(1.8, Math.abs(delta) / Math.max(1, viewport * .58))
      const curve = Math.pow(normalized, Math.max(.1, bendCurve))
      const rotation = reduced.current ? 0 : -Math.sign(delta) * bendAngle * curve
      const z = horizontal
        ? -depth * (1 - Math.exp(-Math.pow(normalized * depthFocus, 2)))
        : -depth * Math.exp(-Math.pow(normalized * depthFocus, 2))
      tile.style.setProperty("--bend-angle", `${rotation}deg`)
      tile.style.setProperty("--bend-depth", `${reduced.current ? 0 : z}px`)
      tile.style.setProperty("--bend-lift", `${reduced.current ? 0 : -Math.min(lift, viewport * .2) * curve}px`)
      tile.style.setProperty("--bend-opacity", String(Math.max(.08, 1 - fade * Math.pow(Math.min(1, normalized), Math.max(.1, fadeCurve)))))
      tile.style.setProperty("--bend-gray", String(Math.max(0, Math.min(1, grayscale * Math.pow(Math.min(1, normalized), .7)))))
      tile.style.setProperty("--bend-flex", String(reduced.current ? 1 : 1 + Math.min(.25, Math.abs(delta / Math.max(1, viewport)) * .12)))
      if (Math.abs(delta) < minDistance) {
        minDistance = Math.abs(delta)
        closest = i
      }
    })
    const logical = closest % safeImages.length
    if (logical !== previous.current) {
      previous.current = logical
      onIndexChangeRef.current?.(logical)
    }
  }, [safeImages.length, horizontal, loop, bendAngle, bendCurve, depth, depthFocus, lift, fade, fadeCurve, grayscale])
  const requestUpdate = React.useCallback(() => { if (!frame.current) frame.current = requestAnimationFrame(update) }, [update])
  React.useLayoutEffect(() => {
    const host = root.current
    if (!host) return
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    reduced.current = motion.matches
    const setMotion = () => { reduced.current = motion.matches; setMotionReduced(motion.matches); requestUpdate() }
    motion.addEventListener("change", setMotion)
    const first = list.current?.children.item(loop ? safeImages.length : 0)
    if (first instanceof HTMLElement) scrollTarget(first, "instant")
    setMotionReduced(motion.matches); setReady(true); requestUpdate()
    return () => { motion.removeEventListener("change", setMotion); cancelAnimationFrame(frame.current); frame.current = 0; if (settle.current) clearTimeout(settle.current) }
  }, [horizontal, loop, safeImages.length])
  React.useLayoutEffect(() => { const host=root.current;if(!host)return;const resize=new ResizeObserver(requestUpdate);resize.observe(host);requestUpdate();return()=>{resize.disconnect();cancelAnimationFrame(frame.current);frame.current=0} }, [requestUpdate])
  React.useEffect(() => {
    if (!autoScroll || motionReduced || !ready) return
    let raf = 0
    let remainder = 0
    lastTime.current = 0
    const move = (now: number) => {
      raf = 0
      const host = root.current
      if (!host) return
      const dt = Math.min(50, now - (lastTime.current || now)); lastTime.current = now
      if (!document.hidden && !pointer.current && !(pauseOnHover && (hovered.current || host.contains(document.activeElement)))) {
        remainder += autoScroll * dt / 1000
        const step = Math.trunc(remainder)
        if (step) {
          scrollTo(host, readScroll(host) + step)
          remainder -= step
          requestUpdate()
        }
      }
      raf = requestAnimationFrame(move)
    }
    raf = requestAnimationFrame(move)
    return () => cancelAnimationFrame(raf)
  }, [autoScroll, motionReduced, pauseOnHover, ready, requestUpdate, horizontal])
  const scheduleSnap = () => {
    requestUpdate()
    if (settle.current) clearTimeout(settle.current)
    if (!snap || autoScroll || pointer.current) return
    settle.current = setTimeout(() => {
      const host = root.current
      if (!host) return
      const center = readScroll(host) + viewportSize(host) / 2
      let nearest: HTMLElement | undefined
      let distance = Infinity
      list.current?.querySelectorAll<HTMLElement>("[data-bend-item]").forEach(tile => {
        const offset = Math.abs(tileCenter(tile) - center)
        if (offset < distance) {
          nearest = tile
          distance = offset
        }
      })
      if (nearest && distance > 1) scrollTarget(nearest)
    }, 130)
  }

  const onWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    userOnWheel?.(event)
    if (event.defaultPrevented || event.ctrlKey || horizontal) return
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX) || wheelSpeed === 1) return
    const host = event.currentTarget
    event.preventDefault()
    scrollTo(host, readScroll(host) + event.deltaY * wheelSpeed)
  }
  const onDown = (event: React.PointerEvent<HTMLDivElement>) => {
    userOnPointerDown?.(event)
    if (event.defaultPrevented || !event.isPrimary || event.button !== 0 || event.pointerType === "touch") return
    if ((event.target as Element).closest("a,button,input,select,textarea,[contenteditable]")) return
    if (settle.current) clearTimeout(settle.current)
    const coordinate = horizontal ? event.clientX : event.clientY
    pointer.current = { id: event.pointerId, start: coordinate, last: coordinate, time: performance.now() }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    userOnPointerMove?.(event)
    const drag = pointer.current
    if (!drag || drag.id !== event.pointerId) return
    const coordinate = horizontal ? event.clientX : event.clientY
    const host = event.currentTarget
    scrollTo(host, readScroll(host) - (coordinate - drag.last) * dragSpeed)
    drag.last = coordinate
  }
  const onUp = (event: React.PointerEvent<HTMLDivElement>) => {
    userOnPointerUp?.(event)
    const drag = pointer.current
    if (!drag || drag.id !== event.pointerId) return
    pointer.current = null
    const speed = (drag.last - drag.start) / Math.max(1, performance.now() - drag.time)
    if (snap && !reduced.current && Math.abs(speed) > .35) scrollTo(event.currentTarget, readScroll(event.currentTarget) - speed * 180)
    scheduleSnap()
  }
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    userOnKeyDown?.(event)
    if (event.defaultPrevented || event.target !== event.currentTarget) return
    const next = horizontal ? "ArrowRight" : "ArrowDown"
    const prev = horizontal ? "ArrowLeft" : "ArrowUp"
    if (![next, prev, "PageDown", "PageUp"].includes(event.key)) return
    const host = event.currentTarget
    event.preventDefault()
    const direction = event.key === next || event.key === "PageDown" ? 1 : -1
    scrollTo(host, readScroll(host) + direction * viewportSize(host) * .72)
  }
  return <div ref={root} data-orientation={orientation} className={`velocity-bend-gallery ${className ?? ""}`} style={{ background: backgroundColor, "--bend-perspective": `${Math.max(200, perspective)}px`, "--bend-aspect": aspectRatio, "--bend-width": `${Math.max(120, itemWidth)}px`, "--bend-gap": `${gap}px`, "--bend-radius": `${borderRadius}px`, "--bend-fade-color": fadeColor, "--bend-vignette": vignetteColor, ...style } as React.CSSProperties} role="region" aria-label={ariaLabel} tabIndex={0} onScroll={event => { userOnScroll?.(event); scheduleSnap() }} onWheel={onWheel} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={event => { userOnPointerCancel?.(event); pointer.current = null }} onLostPointerCapture={() => { pointer.current = null }} onPointerEnter={event => { userOnPointerEnter?.(event); hovered.current = true }} onPointerLeave={event => { userOnPointerLeave?.(event); hovered.current = false }} onKeyDown={onKeyDown} {...props}>
    {horizontal && (edgeGlass || vignette) && <div aria-hidden="true" className={`velocity-bend-gallery__edges ${edgeGlass ? "velocity-bend-gallery__edges--glass" : ""}`} />}
    <div ref={list} className="velocity-bend-gallery__track">{copies.map((image, index) => <div key={`${image.src}-${index}`} data-bend-item="" className="velocity-bend-gallery__tile"><img src={image.src} alt={index >= safeImages.length && loop ? "" : image.alt} loading={index < safeImages.length ? "eager" : "lazy"} draggable={false} /></div>)}</div>
    {vignette && !horizontal && <div className="velocity-bend-gallery__vignette" aria-hidden="true" />}{children && <div className="velocity-bend-gallery__content">{children}</div>}
    <style>{`.velocity-bend-gallery{position:relative;width:100%;height:min(76vh,680px);min-height:360px;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;perspective:var(--bend-perspective);touch-action:pan-y;cursor:grab;user-select:none}.velocity-bend-gallery::-webkit-scrollbar{display:none}.velocity-bend-gallery:active{cursor:grabbing}.velocity-bend-gallery:focus-visible{outline:2px solid #ff805d;outline-offset:-2px}.velocity-bend-gallery__track{display:flex;min-height:100%;flex-direction:column;align-items:center;justify-content:center;gap:var(--bend-gap);padding:45vh 20px;transform-style:preserve-3d;pointer-events:none}.velocity-bend-gallery__tile{position:relative;width:min(100%,var(--bend-width));aspect-ratio:var(--bend-aspect);flex:none;overflow:hidden;border-radius:var(--bend-radius);opacity:var(--bend-opacity,1);transform:rotateX(var(--bend-angle,0deg)) translateY(var(--bend-lift,0px)) translateZ(var(--bend-depth,0px)) scaleY(var(--bend-flex,1));transform-origin:center;filter:grayscale(var(--bend-gray,0));transition:filter .2s;box-shadow:0 18px 42px #0003}.velocity-bend-gallery__tile img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}.velocity-bend-gallery__vignette{position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(to bottom,var(--bend-vignette),transparent 24%,transparent 76%,var(--bend-vignette))}.velocity-bend-gallery__content{position:absolute;inset:0;z-index:3;display:grid;place-items:center;pointer-events:none}.velocity-bend-gallery__content>*{pointer-events:auto} .velocity-bend-gallery[data-orientation=horizontal]{container-type:inline-size;height:clamp(220px,45vw,420px);min-height:0;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;overscroll-behavior-y:auto;touch-action:pan-x pan-y}
    .velocity-bend-gallery[data-orientation=horizontal] .velocity-bend-gallery__track{position:relative;flex-direction:row;width:max-content;height:100%;padding:0 50cqw}
    .velocity-bend-gallery[data-orientation=horizontal] .velocity-bend-gallery__tile{width:min(68cqw,var(--bend-width));transform:translateY(var(--bend-lift,0px)) translateZ(var(--bend-depth,0px)) rotateY(var(--bend-angle,0deg)) scaleX(var(--bend-flex,1))}
    .velocity-bend-gallery__edges{position:sticky;top:0;left:0;width:100%;height:0;z-index:2;pointer-events:none}
    .velocity-bend-gallery__edges::before,.velocity-bend-gallery__edges::after{content:"";position:absolute;top:0;width:clamp(24px,12cqw,110px);height:clamp(220px,45vw,420px)}
    .velocity-bend-gallery__edges::before{left:0;background:linear-gradient(to right,var(--bend-vignette),transparent)}
    .velocity-bend-gallery__edges::after{right:0;background:linear-gradient(to left,var(--bend-vignette),transparent)}
    .velocity-bend-gallery__edges--glass::before,.velocity-bend-gallery__edges--glass::after{backdrop-filter:blur(7px) saturate(1.3)}
    .velocity-bend-gallery__edges--glass::before{mask-image:linear-gradient(to right,#000,transparent)}
    .velocity-bend-gallery__edges--glass::after{mask-image:linear-gradient(to left,#000,transparent)}
    @media(prefers-reduced-motion:reduce){.velocity-bend-gallery__tile{transition:none!important}}`}</style>
  </div>
}
