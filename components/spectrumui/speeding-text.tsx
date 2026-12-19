"use client"

import * as React from "react"

export interface SpeedingTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  value?: number
  from?: number
  words?: string[]
  duration?: number
  interval?: number
  prefix?: string
  suffix?: string
  locale?: string
  decimals?: number
  loop?: boolean
  blurStrength?: number
  maxBlur?: number
  startOnView?: boolean
  paused?: boolean
  replayOnClick?: boolean
}

/** Count to a formatted value or race through a word list with a blur trail. */
export function SpeedingText({
  value = 20000,
  from = 0,
  words,
  duration = 2200,
  interval = 1400,
  prefix = "",
  suffix = "",
  locale = "en-US",
  decimals = 0,
  loop = true,
  blurStrength = 1,
  maxBlur = 14,
  startOnView = true,
  paused = false,
  replayOnClick = false,
  onClick,
  onKeyDown,
  className,
  style,
  ...props
}: SpeedingTextProps) {
  const root = React.useRef<HTMLSpanElement>(null)
  const valueNode = React.useRef<HTMLSpanElement>(null)
  const [started, setStarted] = React.useState(!startOnView)
  const [wordIndex, setWordIndex] = React.useState(0)
  const [replay, setReplay] = React.useState(0)
  const list = words?.length ? words : null
  const reduced = React.useRef(false)
  const formatter = React.useMemo(() => new Intl.NumberFormat(locale, {
    minimumFractionDigits: Math.max(0, Math.min(6, decimals)),
    maximumFractionDigits: Math.max(0, Math.min(6, decimals)),
  }), [decimals, locale])

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    reduced.current = media.matches
    const update = () => { reduced.current = media.matches }
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  React.useEffect(() => {
    if (!startOnView || !root.current || started) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setStarted(true)
    }, { threshold: .1 })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [startOnView, started])

  React.useEffect(() => {
    if (!started || paused || !list || list.length < 2 || reduced.current) return
    const timer = window.setInterval(() => setWordIndex(index => {
      const next = index + 1
      return loop ? next % list.length : Math.min(next, list.length - 1)
    }), Math.max(300, interval))
    return () => window.clearInterval(timer)
  }, [interval, list, loop, paused, started])

  React.useEffect(() => {
    const node = valueNode.current
    if (!node || list || !started || paused) return
    const render = (number: number) => { node.textContent = `${prefix}${formatter.format(number)}${suffix}` }
    if (reduced.current || duration <= 0 || from === value) { render(value); return }
    const start = performance.now()
    let frame = 0
    const tick = (time: number) => {
      const progress = Math.min(1, Math.max(0, (time - start) / duration))
      const eased = 1 - Math.pow(1 - progress, 3)
      render(from + (value - from) * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [duration, formatter, from, list, paused, prefix, replay, started, suffix, value])

  const handleClick = (event: React.MouseEvent<HTMLSpanElement>) => {
    onClick?.(event)
    if (!replayOnClick || event.defaultPrevented) return
    if (list) setWordIndex(0)
    else {
      setStarted(true)
      setReplay(key => key + 1)
    }
  }
  const currentWord = list?.[Math.min(wordIndex, list.length - 1)] ?? ""

  return <span
    ref={root}
    className={["velocity-speeding-text", started ? "is-started" : "", className].filter(Boolean).join(" ")}
    aria-label={list ? currentWord : `${prefix}${formatter.format(value)}${suffix}`}
    aria-live="off"
    role={replayOnClick ? "button" : undefined}
    tabIndex={replayOnClick ? 0 : undefined}
    onClick={handleClick}
    onKeyDown={event => {
      onKeyDown?.(event)
      if (replayOnClick && !event.defaultPrevented && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault()
        if (list) setWordIndex(0)
        setReplay(key => key + 1)
      }
    }}
    style={{ "--speed-blur": `${Math.max(0, Math.min(30, maxBlur * blurStrength))}px`, ...style } as React.CSSProperties}
    {...props}
  >
    {list ? <span key={`${wordIndex}-${replay}`} className="velocity-speeding-text__word" aria-hidden="true">{currentWord}</span> : <span key={replay} ref={valueNode} className="velocity-speeding-text__value" aria-hidden="true">{prefix}{formatter.format(from)}{suffix}</span>}
    <style>{`.velocity-speeding-text{display:inline-block;white-space:nowrap;font-variant-numeric:tabular-nums}.velocity-speeding-text__word,.velocity-speeding-text__value{display:inline-block}.velocity-speeding-text.is-started .velocity-speeding-text__word{animation:velocity-speed-word .52s cubic-bezier(.2,.7,.2,1) both}.velocity-speeding-text.is-started .velocity-speeding-text__value{animation:velocity-speed-value .52s ease-out both}@keyframes velocity-speed-word{from{opacity:0;filter:blur(var(--speed-blur));transform:translateX(.6em)}to{opacity:1;filter:blur(0);transform:translateX(0)}}@keyframes velocity-speed-value{from{filter:blur(var(--speed-blur))}to{filter:blur(0)}}@media(prefers-reduced-motion:reduce){.velocity-speeding-text__word,.velocity-speeding-text__value{animation:none!important;filter:none!important;transform:none!important}}`}</style>
  </span>
}
