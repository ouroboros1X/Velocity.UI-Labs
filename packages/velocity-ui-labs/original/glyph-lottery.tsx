"use client"

import * as React from "react"

export interface GlyphLotteryProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text?: string
  trigger?: "view" | "mount" | "manual"
  direction?: "left" | "right" | "center" | "edges" | "random"
  charset?: string
  spinSpeed?: number
  duration?: number
  stagger?: number
  loop?: boolean
  interval?: number
  spinOnHover?: boolean
  clickToSpin?: boolean
  flickable?: boolean
  fontSize?: number | string
  fontWeight?: number | string
  letterSpacing?: string
  lineHeight?: number
  align?: "left" | "center" | "right"
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
  spinRef?: React.Ref<{ spin: () => void }>
  onComplete?: () => void
}

const DEFAULT_GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
type Reel = { char: string; spinning: boolean; tick: number }

/** Independently animated character reels that spin and settle into a headline. */
export function GlyphLottery({
  text = "Your lucky number", trigger = "view", direction = "left", charset = "auto",
  spinSpeed = 18, duration = 500, stagger = 60, loop = false, interval = 4000,
  spinOnHover = false, clickToSpin = true, flickable = true,
  fontSize = "clamp(2.5rem, 8vw, 6rem)", fontWeight = 700, letterSpacing = "-0.03em",
  lineHeight = 1.1, align = "center", as = "span", spinRef, onComplete,
  className, style, ...props
}: GlyphLotteryProps) {
  const letters = Array.from(text)
  const glyphs = charset === "auto" ? DEFAULT_GLYPHS : charset || DEFAULT_GLYPHS
  const [reels, setReels] = React.useState<Reel[]>(() => letters.map(char => ({ char, spinning: false, tick: 0 })))
  const [active, setActive] = React.useState(false)
  const timeouts = React.useRef<ReturnType<typeof setTimeout>[]>([])
  const ticker = React.useRef<ReturnType<typeof setInterval> | null>(null)
  const started = React.useRef(false)
  const inView = React.useRef(false)
  const pointerStart = React.useRef<{ id: number; y: number; index: number } | null>(null)
  const reduced = React.useRef(false)
  const clear = React.useCallback(() => {
    timeouts.current.forEach(clearTimeout)
    timeouts.current = []
    if (ticker.current) clearInterval(ticker.current)
    ticker.current = null
  }, [])
  const pick = React.useCallback((target: string) => {
    if (/\s/.test(target)) return target
    const pool = target === target.toUpperCase() ? glyphs.toUpperCase() : glyphs.toLowerCase()
    return pool[Math.floor(Math.random() * pool.length)] || target
  }, [glyphs])
  const spin = React.useCallback((onlyIndex?: number) => {
    clear()
    const motionOff = reduced.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const indices = letters.map((_, i) => i).filter(i => (onlyIndex === undefined || onlyIndex === i) && !/\s/.test(letters[i]))
    if (!indices.length || motionOff) {
      setReels(letters.map(char => ({ char, spinning: false, tick: 0 })))
      setActive(false)
      if (motionOff) onComplete?.()
      return
    }
    if (direction === "right") indices.reverse()
    if (direction === "center") indices.sort((a, b) => Math.abs(a-(letters.length-1)/2)-Math.abs(b-(letters.length-1)/2))
    if (direction === "edges") indices.sort((a, b) => Math.abs(a-(letters.length-1)/2)-Math.abs(b-(letters.length-1)/2))
    if (direction === "random") indices.sort(() => Math.random() - .5)
    started.current = true
    setActive(true)
    setReels(current => letters.map((char, i) => ({ char: indices.includes(i) ? pick(char) : char, spinning: indices.includes(i), tick: (current[i]?.tick ?? 0)+1 })))
    const period = Math.max(28, 1000 / Math.max(1, spinSpeed))
    ticker.current = setInterval(() => setReels(current => current.map((reel, i) => reel.spinning ? { ...reel, char: pick(letters[i]), tick: reel.tick + 1 } : reel)), period)
    indices.forEach((index, position) => {
      const orderPos = direction === "edges" ? Math.min(position, indices.length - position - 1) : position
      const delay = Math.max(0, duration) + orderPos * Math.max(0, stagger)
      timeouts.current.push(setTimeout(() => setReels(current => current.map((reel, i) => i === index ? { char: letters[i], spinning: false, tick: reel.tick + 1 } : reel)), delay))
    })
    const end = Math.max(0, duration) + (indices.length - 1) * Math.max(0, stagger) + 120
    timeouts.current.push(setTimeout(() => { clear(); setActive(false); setReels(letters.map(char => ({ char, spinning: false, tick: 0 }))); onComplete?.() }, end))
  }, [clear, direction, duration, letters.join(""), onComplete, pick, spinSpeed, stagger])
  React.useImperativeHandle(spinRef, () => ({ spin: () => spin() }), [spin])
  React.useEffect(() => { reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches }, [])
  React.useEffect(() => { setReels(letters.map(char => ({ char, spinning: false, tick: 0 }))); started.current = false; clear() }, [text, clear])
  const root = React.useRef<HTMLElement>(null)
  React.useEffect(() => {
    if (trigger !== "view" || !root.current) return
    const observer = new IntersectionObserver(([entry]) => { inView.current = entry.isIntersecting; if (entry.isIntersecting && !started.current) spin() }, { threshold: .5 })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [trigger, spin])
  React.useEffect(() => { if (trigger === "mount") spin() }, [trigger, spin])
  React.useEffect(() => {
    if (!loop) return
    const id = window.setInterval(() => { if (trigger !== "view" || inView.current) spin() }, Math.max(500, interval))
    return () => window.clearInterval(id)
  }, [loop, interval, trigger, spin])
  React.useEffect(() => () => clear(), [clear])
  const Tag = as
  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    props.onKeyDown?.(event)
    if (!event.defaultPrevented && clickToSpin && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); spin() }
  }
  return <Tag ref={root as React.Ref<never>} {...props} aria-label={text} aria-busy={active} role={clickToSpin ? "button" : props.role} tabIndex={clickToSpin ? (props.tabIndex ?? 0) : props.tabIndex}
    className={["inline-block select-none", clickToSpin ? "cursor-pointer" : "", className].filter(Boolean).join(" ")}
    onClick={event => { props.onClick?.(event); if (!event.defaultPrevented && clickToSpin) spin() }}
    onKeyDown={handleKeyDown}
    onPointerEnter={event => { props.onPointerEnter?.(event); if (spinOnHover) spin() }}
    style={{ fontSize, fontWeight, letterSpacing, lineHeight, textAlign: align, ...style }}>
    <span aria-hidden="true">{reels.map((reel, index) => <span key={index} onPointerDown={event => { if (flickable) pointerStart.current = { id: event.pointerId, y: event.clientY, index } }} onPointerUp={event => {
      const start = pointerStart.current
      if (!start || start.id !== event.pointerId || Math.abs(event.clientY - start.y) < 22) return
      event.stopPropagation(); pointerStart.current = null; spin(start.index)
    }} onClick={event => { event.stopPropagation(); if (!clickToSpin && flickable) spin(index) }}
      className={reel.spinning ? "velocity-glyph-reel is-spinning" : "velocity-glyph-reel"} style={{ "--reel-tick": `${reel.tick % 2 ? -2 : 2}px` } as React.CSSProperties}>{reel.char === " " ? "\u00a0" : reel.char}</span>)}</span>
    <style>{`.velocity-glyph-reel{display:inline-block;min-width:.34em;text-align:center;transition:transform 100ms ease,color 160ms ease}.velocity-glyph-reel.is-spinning{animation:velocity-reel-roll 90ms linear infinite;filter:blur(.35px)}@keyframes velocity-reel-roll{0%{transform:translateY(-2px)}50%{transform:translateY(2px)}100%{transform:translateY(-2px)}}@media(prefers-reduced-motion:reduce){.velocity-glyph-reel.is-spinning{animation:none;filter:none}}`}</style>
  </Tag>
}
