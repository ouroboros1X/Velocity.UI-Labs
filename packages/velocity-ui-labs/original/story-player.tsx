"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"

export interface StorySlide {
  id: string
  title: string
  subtitle?: string
  accent?: string
  durationMs?: number
}

export interface StoryPlayerProps extends React.HTMLAttributes<HTMLDivElement> {
  stories: readonly StorySlide[]
  autoPlay?: boolean
  onStoryChange?: (index: number) => void
}

/** Tap-through interactive story player with segmented progress bars, hold/pause toggle and keyboard navigation. */
export function StoryPlayer({
  stories,
  autoPlay = true,
  onStoryChange,
  className,
  ...props
}: StoryPlayerProps) {
  const [index, setIndex] = React.useState(0)
  const [progress, setProgress] = React.useState(0)
  const [paused, setPaused] = React.useState(!autoPlay)

  const current = stories[index]
  const duration = current?.durationMs ?? 4000

  const goTo = React.useCallback(
    (next: number) => {
      const safe = (next + stories.length) % Math.max(1, stories.length)
      setIndex(safe)
      setProgress(0)
      onStoryChange?.(safe)
    },
    [stories.length, onStoryChange],
  )

  React.useEffect(() => {
    if (paused || stories.length === 0) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduced.matches) return
    let frame = 0
    let last = performance.now()
    let elapsed = (progress / 100) * duration
    const step = (now: number) => {
      elapsed += Math.min(60, now - last)
      last = now
      const pct = Math.min(100, (elapsed / duration) * 100)
      setProgress(pct)
      if (pct >= 100) {
        goTo(index + 1)
      } else {
        frame = requestAnimationFrame(step)
      }
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [paused, index, duration, stories.length, goTo])

  if (!current) return null

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(index + 1)
        else if (e.key === "ArrowLeft") goTo(index - 1)
        else if (e.key === " ") {
          e.preventDefault()
          setPaused((p) => !p)
        }
      }}
      aria-label={`Story ${index + 1} of ${stories.length}: ${current.title}`}
      className={[
        "relative flex h-80 w-full max-w-xs flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 p-4 text-white shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        background: `radial-gradient(circle at 30% 20%, ${current.accent ?? "#6366f1"}55, #09090b 75%)`,
      }}
      {...props}
    >
      {/* Segmented progress */}
      <div className="relative z-20 space-y-3">
        <div className="flex gap-1.5" aria-hidden="true">
          {stories.map((s, i) => (
            <div key={s.id} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
              <div
                className="h-full bg-white transition-[width] duration-75"
                style={{ width: i < index ? "100%" : i === index ? `${progress}%` : "0%" }}
              />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-[11px] text-white/70">
            {index + 1} / {stories.length}
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play stories" : "Pause stories"}
            className="rounded-full bg-white/10 p-1.5 hover:bg-white/20"
          >
            {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          </button>
        </div>
      </div>

      {/* Tap zones */}
      <button
        type="button"
        aria-label="Previous story"
        onClick={() => goTo(index - 1)}
        className="absolute inset-y-12 left-0 z-10 flex w-1/3 items-center justify-start pl-2 opacity-0 transition-opacity hover:opacity-100"
      >
        <ChevronLeft className="size-5 text-white/80" />
      </button>
      <button
        type="button"
        aria-label="Next story"
        onClick={() => goTo(index + 1)}
        className="absolute inset-y-12 right-0 z-10 flex w-1/3 items-center justify-end pr-2 opacity-0 transition-opacity hover:opacity-100"
      >
        <ChevronRight className="size-5 text-white/80" />
      </button>

      <div className="relative z-20 space-y-1">
        <h3 className="text-lg font-semibold leading-snug">{current.title}</h3>
        {current.subtitle ? <p className="text-xs leading-relaxed text-white/75">{current.subtitle}</p> : null}
      </div>
    </div>
  )
}
