"use client"

import * as React from "react"

export interface ImageMorphSlide {
  src: string
  alt: string
  caption?: string
}

export interface ImageMorphCarouselProps {
  slides: ImageMorphSlide[]
  label?: string
  duration?: number
  strength?: number
  className?: string
}

export function ImageMorphCarousel({
  slides,
  label = "Image carousel",
  duration = 640,
  strength = 54,
  className,
}: ImageMorphCarouselProps) {
  const [selected, setSelected] = React.useState(0)
  const [outgoing, setOutgoing] = React.useState<ImageMorphSlide>()
  const overlay = React.useRef<HTMLImageElement>(null)
  const displacement = React.useRef<SVGFEDisplacementMapElement>(null)
  const filterId = React.useId()
  const startX = React.useRef<number | null>(null)
  const currentIndex = Math.min(selected, Math.max(0, slides.length - 1))
  const current = slides[currentIndex]

  function step(direction: number) {
    if (slides.length < 2 || !current || outgoing) return
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && duration > 0) setOutgoing(current)
    setSelected((currentIndex + direction + slides.length) % slides.length)
  }

  React.useEffect(() => {
    if (!outgoing || !overlay.current) return
    const element = overlay.current
    const map = displacement.current
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const finish = () => setOutgoing(undefined)
    let frame = 0
    let began: number | undefined
    function paint(now: number) {
      began ??= now
      const progress = Math.min(1, (now - began) / Math.max(1, duration))
      map?.setAttribute("scale", String(Math.sin(Math.PI * progress) * strength))
      element.style.opacity = String(1 - progress)
      if (progress < 1 && !motion.matches) frame = requestAnimationFrame(paint)
      else finish()
    }
    frame = requestAnimationFrame(paint)
    return () => {
      cancelAnimationFrame(frame)
      map?.setAttribute("scale", "0")
    }
  }, [outgoing, duration, strength])

  if (!current) return null

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      className={className}
      onKeyDown={event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
        event.preventDefault()
        step(event.key === "ArrowRight" ? 1 : -1)
      }}
    >
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id={filterId} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".012 .026" numOctaves="2" seed={8} result="noise" />
          <feDisplacementMap ref={displacement} in="SourceGraphic" in2="noise" scale={0} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div
        className="relative aspect-[3/2] touch-pan-y overflow-hidden rounded-xl bg-muted"
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return
          startX.current = event.clientX
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerUp={event => {
          const start = startX.current
          startX.current = null
          if (start !== null && Math.abs(event.clientX - start) > 40) step(event.clientX < start ? 1 : -1)
        }}
        onLostPointerCapture={() => { startX.current = null }}
      >
        <img alt={current.alt} src={current.src} draggable={false} className="size-full object-cover" />
        {outgoing && <img ref={overlay} alt="" src={outgoing.src} draggable={false} className="pointer-events-none absolute inset-0 size-full object-cover" style={{ filter: `url(#${filterId})` }} />}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 text-sm">
        <button type="button" onClick={() => step(-1)} disabled={slides.length < 2} className="rounded-md border px-3 py-2 focus-visible:outline-2">Previous</button>
        <p aria-live="polite" className="text-center text-muted-foreground">{current.caption ?? current.alt} · {currentIndex + 1} / {slides.length}</p>
        <button type="button" onClick={() => step(1)} disabled={slides.length < 2} className="rounded-md border px-3 py-2 focus-visible:outline-2">Next</button>
      </div>
    </section>
  )
}
