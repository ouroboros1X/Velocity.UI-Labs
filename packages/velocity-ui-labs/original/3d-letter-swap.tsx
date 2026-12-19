"use client"

import * as React from "react"

export interface ThreeDLetterSwapProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string
  direction?: "top" | "bottom"
  stagger?: number
  duration?: number
  playOnScroll?: boolean
  onAnimationStart?: () => void
  onAnimationComplete?: () => void
}

/** A lightweight, original 3D glyph turn with staggered timing and accessible text. */
export function ThreeDLetterSwap({
  text,
  direction = "top",
  stagger = 35,
  duration = 600,
  playOnScroll = false,
  onAnimationStart,
  onAnimationComplete,
  onPointerEnter,
  className,
  style,
  ...props
}: ThreeDLetterSwapProps) {
  const root = React.useRef<HTMLSpanElement>(null)
  const [playing, setPlaying] = React.useState(false)
  const reduced = React.useRef(false)
  const hasPlayed = React.useRef(false)
  const endTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const chars = React.useMemo(() => Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text), part => part.segment), [text])

  const play = React.useCallback(() => {
    if (reduced.current || playing) return
    if (endTimer.current) clearTimeout(endTimer.current)
    setPlaying(true)
    onAnimationStart?.()
    endTimer.current = setTimeout(() => {
      setPlaying(false)
      onAnimationComplete?.()
    }, Math.max(0, duration) + Math.max(0, stagger) * Math.max(0, chars.length - 1))
  }, [chars.length, duration, onAnimationComplete, onAnimationStart, playing, stagger])

  React.useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!playOnScroll || !root.current || reduced.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasPlayed.current) {
        hasPlayed.current = true
        play()
      }
    }, { threshold: .1 })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [play, playOnScroll])
  React.useEffect(() => () => { if (endTimer.current) clearTimeout(endTimer.current) }, [])

  return <span
    ref={root}
    className={["velocity-3d-letter-swap", playing ? "is-playing" : "", className].filter(Boolean).join(" ")}
    aria-label={text}
    onPointerEnter={event => { onPointerEnter?.(event); if (!event.defaultPrevented) play() }}
    style={{ perspective: "900px", ...style }}
    {...props}
  >
    <span className="velocity-3d-letter-swap__sr">{text}</span>
    <span aria-hidden="true" className="velocity-3d-letter-swap__visual">
      {chars.map((char, index) => char === " " ? <span key={index} className="velocity-3d-letter-swap__space">{"\u00a0"}</span> : <span key={index} className="velocity-3d-letter-swap__cell" style={{ "--swap-delay": `${index * Math.max(0, stagger)}ms`, "--swap-duration": `${Math.max(80, duration)}ms`, "--swap-sign": direction === "top" ? "-1" : "1" } as React.CSSProperties}>
        <span className="velocity-3d-letter-swap__faces"><span>{char}</span><span>{char}</span></span>
      </span>)}
    </span>
    <style>{`.velocity-3d-letter-swap{display:inline-block;vertical-align:baseline}.velocity-3d-letter-swap__sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.velocity-3d-letter-swap__visual{display:inline-block;white-space:pre-wrap}.velocity-3d-letter-swap__cell{display:inline-block;position:relative;vertical-align:baseline;perspective:900px;transform-style:preserve-3d}.velocity-3d-letter-swap__faces{display:block;position:relative;transform-style:preserve-3d}.velocity-3d-letter-swap__faces>span{display:block;backface-visibility:hidden;transform-origin:center center}.velocity-3d-letter-swap__faces>span+span{position:absolute;inset:0;transform:rotateX(calc(var(--swap-sign) * -90deg));opacity:.72}.velocity-3d-letter-swap.is-playing .velocity-3d-letter-swap__faces{animation:velocity-letter-turn var(--swap-duration) cubic-bezier(.2,.72,.22,1) both;animation-delay:var(--swap-delay)}@keyframes velocity-letter-turn{0%{transform:rotateX(0)}100%{transform:rotateX(calc(var(--swap-sign) * 90deg))}}@media(prefers-reduced-motion:reduce){.velocity-3d-letter-swap__faces{animation:none!important}}`}</style>
  </span>
}
