"use client"

import * as React from "react"

export interface CipherRevealProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text?: string
  trigger?: "view" | "mount" | "manual"
  order?: "left" | "right" | "center" | "random"
  from?: "blank" | "scrambled"
  charset?: string
  duration?: number
  scramble?: number
  rate?: number
  hover?: "trail" | "replay" | "none"
  trailDuration?: number
  loop?: boolean
  interval?: number
  color?: string
  scrambleColor?: string
  fontSize?: number | string
  fontWeight?: number | string
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
  replayRef?: React.Ref<{ replay: () => void }>
  onComplete?: () => void
}

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*"

/** Decode a headline from randomized glyphs, with optional pointer and loop replay. */
export function CipherReveal({
  text = "Ideas into reality", trigger = "view", order = "left", from = "blank", charset = "auto",
  duration = 1.4, scramble = 0.45, rate = 14, hover = "trail", trailDuration = 0.36, loop = false,
  interval = 5, color = "currentColor", scrambleColor = "currentColor", fontSize = "clamp(2rem, 6vw, 4.5rem)",
  fontWeight = 600, as = "span", className, style, replayRef, onComplete, ...props
}: CipherRevealProps) {
  const root = React.useRef<HTMLElement>(null)
  const timers = React.useRef<ReturnType<typeof setTimeout>[]>([])
  const started = React.useRef(false)
  const inView = React.useRef(false)
  const chars = Array.from(text)
  const [glyphs, setGlyphs] = React.useState(chars)
  const glyphSet = charset === "auto" ? GLYPHS : (charset || GLYPHS)
  const clear = React.useCallback(() => { timers.current.forEach(clearTimeout); timers.current = [] }, [])
  const scrambleChar = React.useCallback((char: string) => {
    if (/\s/.test(char)) return char
    const source = char === char.toUpperCase() ? glyphSet.toUpperCase() : glyphSet.toLowerCase()
    return source[Math.floor(Math.random() * source.length)] ?? char
  }, [glyphSet])
  const replay = React.useCallback(() => {
    clear()
    started.current = true
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGlyphs(chars)
      onComplete?.()
      return
    }
    const count = chars.length
    const indices = Array.from({ length: count }, (_, i) => i)
    if (order === "right") indices.reverse()
    if (order === "center") indices.sort((a, b) => Math.abs(a - (count - 1) / 2) - Math.abs(b - (count - 1) / 2))
    if (order === "random") indices.sort(() => Math.random() - 0.5)
    setGlyphs(from === "blank" ? chars.map(c => /\s/.test(c) ? c : "") : chars.map(scrambleChar))
    const tick = Math.max(24, 1000 / Math.max(1, rate))
    const steps = Math.max(1, Math.ceil(duration * 1000 / tick))
    const resolved = new Set<number>()
    indices.forEach((index, position) => {
      const resolveAt = Math.round(position / Math.max(1, count - 1) * Math.max(0, steps - 1))
      const resolveTimer = setTimeout(() => {
        resolved.add(index)
        setGlyphs(current => current.map((char, i) => i === index ? chars[index] : char))
      }, resolveAt * tick + scramble * 1000)
      timers.current.push(resolveTimer)
    })
    const animateTimer = setInterval(() => {
      setGlyphs(current => current.map((char, i) => resolved.has(i) || /\s/.test(chars[i]) ? chars[i] : scrambleChar(chars[i])))
    }, tick)
    timers.current.push(animateTimer as unknown as ReturnType<typeof setTimeout>)
    const stopTimer = setTimeout(() => { clear(); setGlyphs(chars); onComplete?.() }, scramble * 1000 + duration * 1000 + 100)
    timers.current.push(stopTimer)
  }, [chars.join(""), clear, duration, from, order, rate, scramble, scrambleChar, onComplete])
  React.useImperativeHandle(replayRef, () => ({ replay }), [replay])
  React.useEffect(() => {
    setGlyphs(chars)
    started.current = false
  }, [text])
  React.useEffect(() => {
    if (trigger === "mount") replay()
    if (trigger === "view" && root.current) {
      const node = root.current
      const observer = new IntersectionObserver(([entry]) => {
        inView.current = entry.isIntersecting
        if (entry.isIntersecting && !started.current) replay()
        if (!entry.isIntersecting && loop) started.current = false
      }, { threshold: 0.5 })
      observer.observe(node)
      return () => observer.disconnect()
    }
    return () => clear()
  }, [trigger, loop, replay, clear])
  React.useEffect(() => {
    if (!loop) return
    const timer = setInterval(() => { if (trigger !== "view" || inView.current) replay() }, Math.max(1, interval) * 1000)
    return () => clearInterval(timer)
  }, [loop, interval, trigger, replay])
  React.useEffect(() => () => clear(), [clear])
  const Tag = as
  function hoverGlyph(index: number) {
    if (hover !== "trail" || /\s/.test(chars[index])) return
    setGlyphs(current => current.map((char, i) => i === index ? scrambleChar(chars[index]) : char))
    const timer = setTimeout(() => setGlyphs(current => current.map((char, i) => i === index ? chars[index] : char)), trailDuration * 1000)
    timers.current.push(timer)
  }
  return <Tag ref={root as React.Ref<never>} {...props} aria-label={text} className={className} onPointerEnter={event => { props.onPointerEnter?.(event); if (hover === "replay") replay() }} style={{ color, fontSize, fontWeight, whiteSpace: "pre-wrap", ...style }}>
    <span aria-hidden="true">{glyphs.map((char, index) => <span key={index} onPointerEnter={() => hoverGlyph(index)} style={{ color: char === chars[index] ? color : scrambleColor, transition: "color 180ms ease" }}>{char || "\u00a0"}</span>)}</span>
  </Tag>
}
