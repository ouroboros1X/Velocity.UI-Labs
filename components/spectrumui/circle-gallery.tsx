"use client"

import * as React from "react"

export interface CircleGalleryItem { src: string; alt?: string; title?: string; subtitle?: string; href?: string; fullSrc?: string }
export interface CircleGalleryProps extends React.HTMLAttributes<HTMLDivElement> {
  images: (string | CircleGalleryItem)[]; radiusPercent?: number; itemWidth?: number; itemHeight?: number; itemScale?: number; borderRadius?: number
  enableDrag?: boolean; throwResistance?: number; animationDuration?: number; showNumbers?: boolean; autoSpin?: number; autoplay?: "off" | "drift" | "step"; interval?: number
  lightbox?: boolean; snapToItem?: boolean; pauseOnHover?: boolean; wheel?: boolean; controls?: boolean; captions?: boolean; itemClassName?: string
  onItemClick?: (index: number, image: string) => void; onImageSelect?: (item: CircleGalleryItem, index: number) => void; onIndexChange?: (index: number) => void
}
/** A draggable circular gallery of image cards with inertial rotation and optional auto-spin. */
export function CircleGallery({
  images, radiusPercent = 38, itemWidth = 220, itemHeight = 280, itemScale = .86, borderRadius = 14, enableDrag = true,
  throwResistance = .35, animationDuration = .9, showNumbers = true, autoSpin = 0, autoplay = "off", interval = 3200,
  lightbox = false, snapToItem = false, pauseOnHover = true, wheel = false, controls = false, captions = false, itemClassName = "", onItemClick, onImageSelect, onIndexChange,
  className, style, onPointerDown, onPointerMove, onPointerUp, onKeyDown: userOnKeyDown, onWheel: userOnWheel, ...props
}: CircleGalleryProps) {
  const root = React.useRef<HTMLDivElement>(null), ring = React.useRef<HTMLDivElement>(null), frame = React.useRef(0)
  const dialog = React.useRef<HTMLDialogElement>(null)
  const titleId = React.useId()
  const [enlarged, setEnlarged] = React.useState<CircleGalleryItem>()
  const motion = React.useRef({ angle: 0, velocity: 0, lastTime: 0, active: false, downX: 0, startX: 0, dragged: false, pointerId: -1, hovered: false })
  const reduced = React.useRef(false), [activeIndex, setActiveIndex] = React.useState(0)
  const safeWidth = Math.max(112, Math.min(itemWidth, 330)), safeHeight = Math.max(140, Math.min(itemHeight, 420))
  const radius = Math.max(10, Math.min(50, radiusPercent))
  const items = React.useMemo(() => images.map((image, index) => ({ ...(typeof image === "string" ? { src: image } : image), index })), [images])
  const count = Math.max(1, items.length), step = 360 / count
  const render = React.useCallback((now: number) => {
    frame.current = 0
    const state = motion.current, node = ring.current
    if (!node) return
    const dt = Math.min(40, now - (state.lastTime || now)); state.lastTime = now
    if (!dialog.current?.open && !state.active && !reduced.current && !(pauseOnHover && state.hovered)) {
      if (autoplay === "drift") state.angle += (autoSpin || 7) * dt / 1000
      state.angle += state.velocity * dt
      state.velocity *= Math.pow(Math.max(.01, Math.min(.99, 1 - throwResistance)), dt / 16.67)
      if (Math.abs(state.velocity) < .003) state.velocity = 0
    }
    node.style.setProperty("--circle-rotation", `${state.angle}deg`)
    const nearest = ((Math.round(-state.angle / step) % count) + count) % count
    setActiveIndex(current => { if (current !== nearest) { onIndexChange?.(nearest); return nearest } return current })
    if (!reduced.current && (state.active || autoplay === "drift" || state.velocity !== 0)) frame.current = requestAnimationFrame(render)
  }, [autoSpin, autoplay, count, onIndexChange, pauseOnHover, step, throwResistance])
  const schedule = React.useCallback(() => { if (!frame.current) frame.current = requestAnimationFrame(render) }, [render])
  const select = React.useCallback((index: number) => {
    const safe = ((index % count) + count) % count
    motion.current.angle = -safe * step; motion.current.velocity = 0; setActiveIndex(safe); onIndexChange?.(safe); schedule()
  }, [count, onIndexChange, step, schedule])
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)"); reduced.current = media.matches
    const sync = () => { reduced.current = media.matches; if (!media.matches) schedule(); else { cancelAnimationFrame(frame.current); frame.current = 0 } }
    media.addEventListener("change", sync); schedule()
    return () => { media.removeEventListener("change", sync); cancelAnimationFrame(frame.current); frame.current = 0 }
  }, [schedule])
  React.useEffect(() => {
    if (autoplay !== "step" || reduced.current) return
    const timer = window.setInterval(() => { if (!dialog.current?.open && !reduced.current && !motion.current.active && !(pauseOnHover && motion.current.hovered)) select(activeIndex + 1) }, Math.max(800, interval))
    return () => window.clearInterval(timer)
  }, [activeIndex, autoplay, interval, pauseOnHover, select])
  const down = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event)
    if (event.defaultPrevented || !enableDrag || event.button !== 0 || !event.isPrimary) return
    if ((event.target as Element).closest("dialog, .velocity-circle-gallery__controls")) return
    const state = motion.current
    state.active = true
    state.pointerId = event.pointerId
    state.startX = state.downX = event.clientX
    state.dragged = false
    state.velocity = 0
    state.lastTime = performance.now()
    schedule()
  }
  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    const state = motion.current
    if (!state.active || state.pointerId !== event.pointerId) return
    if (!state.dragged) {
      if (Math.abs(event.clientX - state.startX) < 6) return
      state.dragged = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    const now = performance.now()
    const dx = event.clientX - state.downX
    state.angle += dx * .42
    state.velocity = dx * .42 / Math.max(1, now - state.lastTime)
    state.lastTime = now
    state.downX = event.clientX
    schedule()
  }
  const chooseImage = (event: React.MouseEvent<HTMLButtonElement>, index: number) => {
    if (event.detail > 0 && motion.current.dragged) return
    const item = items[index]
    select(index)
    onItemClick?.(index, item.src)
    onImageSelect?.(item, index)
    if (lightbox && dialog.current && !dialog.current.open) {
      setEnlarged(item)
      dialog.current.showModal()
    }
  }
  const up = (event: React.PointerEvent<HTMLDivElement>) => { onPointerUp?.(event); const state = motion.current; if (state.pointerId !== event.pointerId) return; state.active = false; state.pointerId = -1; if (snapToItem) { const nearest = Math.round(-state.angle / step); state.angle = -nearest * step; state.velocity = 0 } schedule() }
  const cancel = () => { motion.current.active = false; motion.current.pointerId = -1; schedule() }
  const keyDown = (event: React.KeyboardEvent<HTMLDivElement>) => { userOnKeyDown?.(event); if (event.defaultPrevented || dialog.current?.open) return; if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); select(activeIndex + (event.key === "ArrowLeft" ? -1 : 1)) } }
  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => { userOnWheel?.(event); if (event.defaultPrevented || dialog.current?.open) return; if (wheel && Math.abs(event.deltaY) > Math.abs(event.deltaX)) { event.preventDefault(); select(activeIndex + (event.deltaY > 0 ? 1 : -1)) } }
  const current = items[activeIndex]
  const ringRadius = `clamp(60px, ${Math.min(42, radius * .85)}vw, 260px)`
  return <div {...props} ref={root} className={`velocity-circle-gallery ${className ?? ""}`} style={{ "--circle-width": `${safeWidth}px`, "--circle-height": `${safeHeight}px`, "--circle-radius": `${borderRadius}px`, "--circle-scale": itemScale, "--circle-z": ringRadius, "--circle-duration": `${Math.max(.15, animationDuration)}s`, ...style } as React.CSSProperties} role="region" aria-roledescription="carousel" aria-label={props["aria-label"] ?? "Circular image gallery"} tabIndex={0} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel} onKeyDown={keyDown} onWheel={handleWheel} onMouseEnter={() => { motion.current.hovered = true }} onMouseLeave={() => { motion.current.hovered = false; if (!motion.current.dragged) cancel() }}>
    <div className="velocity-circle-gallery__stage" style={{ width: "min(84vw, 620px)", height: "min(84vw, 620px)" }}>
      <div ref={ring} className="velocity-circle-gallery__ring" style={{ "--circle-count": count } as React.CSSProperties}>
        {items.map(({ src, alt, title, index }) => <button key={`${src}-${index}`} type="button" className={`velocity-circle-gallery__card ${itemClassName}`} aria-label={alt || title || `View image ${index + 1}`} aria-current={activeIndex === index ? "true" : undefined} aria-haspopup={lightbox ? "dialog" : undefined} onClick={event => chooseImage(event, index)} style={{ transform: `rotateY(${index * step}deg) translateZ(var(--circle-z)) scale(var(--circle-scale))` } as React.CSSProperties}>
          <img src={src} alt={alt ?? ""} draggable={false} />{showNumbers && <span>{String(index + 1).padStart(3, "0")}</span>}
        </button>)}
      </div>
    </div>
    {captions && current && <div className="velocity-circle-gallery__caption" aria-live="polite"><strong>{current.title ?? `Image ${activeIndex + 1}`}</strong>{current.subtitle && <span>{current.subtitle}</span>}</div>}
    {controls && count > 1 && <div className="velocity-circle-gallery__controls"><button type="button" aria-label="Previous image" onClick={() => select(activeIndex - 1)}>←</button><span>{String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span><button type="button" aria-label="Next image" onClick={() => select(activeIndex + 1)}>→</button></div>}
    {lightbox && (
      <dialog ref={dialog} aria-labelledby={titleId} className="m-auto max-h-[90dvh] w-[min(92vw,64rem)] overflow-auto rounded-xl border border-border bg-background p-4 text-foreground backdrop:bg-black/75" onClose={() => setEnlarged(undefined)}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id={titleId} className="font-medium">{enlarged?.title ?? enlarged?.alt ?? "Full image"}</h2>
          <button autoFocus type="button" className="rounded-md border px-3 py-2 text-sm focus-visible:outline-2" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        {enlarged && <img className="mx-auto max-h-[72dvh] w-full object-contain" src={enlarged.fullSrc ?? enlarged.src} alt={enlarged.alt ?? enlarged.title ?? ""} />}
      </dialog>
    )}
    <style>{`.velocity-circle-gallery{position:relative;display:grid;width:100%;min-height:380px;place-items:center;overflow:hidden;perspective:1100px;touch-action:pan-y;cursor:${enableDrag?"grab":"default"};user-select:none;color:var(--foreground,#fff)}.velocity-circle-gallery:active{cursor:grabbing}.velocity-circle-gallery:focus-visible{outline:2px solid #ff805d;outline-offset:-2px;border-radius:16px}.velocity-circle-gallery__stage{position:relative;display:grid;place-items:center;perspective:1100px;transform-style:preserve-3d}.velocity-circle-gallery__ring{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateY(var(--circle-rotation,0deg));will-change:transform}.velocity-circle-gallery__card{position:absolute;left:50%;top:50%;translate:-50% -50%;width:min(var(--circle-width),42vw);height:min(var(--circle-height),54vw);padding:0;overflow:hidden;border:1px solid #ffffff30;border-radius:var(--circle-radius);background:#202027;color:#fff;backface-visibility:hidden;transform-origin:center center;cursor:pointer;box-shadow:0 20px 45px #0007;transition:filter var(--circle-duration) ease,scale var(--circle-duration) ease}.velocity-circle-gallery__card img{width:100%;height:100%;object-fit:cover;pointer-events:none}.velocity-circle-gallery__card span{position:absolute;left:12px;bottom:10px;padding:4px 7px;border-radius:5px;background:#0008;color:#fff;font:600 10px/1 ui-monospace,monospace;letter-spacing:.14em}.velocity-circle-gallery__card:hover{filter:brightness(1.08)}.velocity-circle-gallery__caption{position:absolute;bottom:54px;left:0;right:0;display:grid;gap:4px;text-align:center;pointer-events:none}.velocity-circle-gallery__caption span{opacity:.65;font-size:.85em}.velocity-circle-gallery__controls{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:16px;font:12px ui-monospace,monospace}.velocity-circle-gallery__controls button{width:32px;height:32px;border:1px solid currentColor;border-radius:50%;background:transparent;color:inherit;cursor:pointer}@media(max-width:600px){.velocity-circle-gallery{min-height:300px}.velocity-circle-gallery__card{width:min(var(--circle-width),48vw);height:min(var(--circle-height),58vw)}}@media(prefers-reduced-motion:reduce){.velocity-circle-gallery__card{transition:none!important}}`}</style>
  </div>
}
