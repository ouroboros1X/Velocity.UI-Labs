"use client"
import * as React from "react"

export interface ShapeBlurProps extends React.HTMLAttributes<HTMLDivElement> {
  maxBlur?: number
  children: React.ReactNode
}

/** Defocus a shape or wordmark while the pointer is over its frame. */
export function ShapeBlur({ maxBlur = 10, children, className = "", onPointerMove, onPointerLeave, ...props }: ShapeBlurProps) {
  const shape = React.useRef<HTMLDivElement>(null)
  const target = React.useRef(0)
  const current = React.useRef(0)
  const frame = React.useRef<number | null>(null)
  const reduced = React.useRef(false)
  const animate = React.useCallback(() => {
    if (frame.current !== null) return
    const tick = () => {
      const next = reduced.current ? target.current : current.current + (target.current - current.current) * 0.18
      current.current = next
      if (shape.current) shape.current.style.filter = next < 0.05 ? "none" : `blur(${next.toFixed(2)}px)`
      if (Math.abs(target.current - next) > 0.05) frame.current = requestAnimationFrame(tick)
      else { current.current = target.current; frame.current = null }
    }
    frame.current = requestAnimationFrame(tick)
  }, [])
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => { reduced.current = media.matches }
    update()
    media.addEventListener("change", update)
    return () => {
      media.removeEventListener("change", update)
      if (frame.current !== null) cancelAnimationFrame(frame.current)
      frame.current = null
    }
  }, [])
  return <div {...props} className={`overflow-hidden ${className}`}
    onPointerMove={e => {
      onPointerMove?.(e)
      if (e.pointerType === "touch") return
      const r = e.currentTarget.getBoundingClientRect()
      const dx = (e.clientX - r.left - r.width / 2) / Math.max(1, r.width / 2)
      const dy = (e.clientY - r.top - r.height / 2) / Math.max(1, r.height / 2)
      target.current = Math.max(0, maxBlur) * Math.max(0.15, 1 - Math.hypot(dx, dy) * 0.55)
      animate()
    }}
    onPointerLeave={e => { onPointerLeave?.(e); target.current = 0; animate() }}>
    <div ref={shape} className="will-change-[filter]">{children}</div>
  </div>
}
