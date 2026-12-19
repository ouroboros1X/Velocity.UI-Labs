"use client"

import * as React from "react"
import { Pause, Play, Volume2, VolumeX } from "lucide-react"

export interface AudioPlayerStudioProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  artist?: string
  durationSeconds?: number
}

const BARS = [28, 48, 72, 42, 86, 62, 34, 78, 92, 54, 40, 82, 66, 36, 58, 74, 46, 64, 30, 50]

/** Studio waveform audio player with scrubbable equalizer bars, playback speed selector and mute toggle. */
export function AudioPlayerStudio({
  title = "Ambient Synthesis 04",
  artist = "Velocity Sound Lab",
  durationSeconds = 184,
  className,
  ...props
}: AudioPlayerStudioProps) {
  const [playing, setPlaying] = React.useState(false)
  const [muted, setMuted] = React.useState(false)
  const [speed, setSpeed] = React.useState<1 | 1.5 | 2>(1)
  const [progress, setProgress] = React.useState(35)

  React.useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 0.8 * speed))
    }, 200)
    return () => window.clearInterval(timer)
  }, [playing, speed])

  const elapsed = Math.round((progress / 100) * durationSeconds)
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`

  return (
    <div
      className={[
        "mx-auto w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3>
          <p className="text-[11px] text-neutral-500">{artist}</p>
        </div>
        <button
          type="button"
          onClick={() => setSpeed((s) => (s === 1 ? 1.5 : s === 1.5 ? 2 : 1))}
          className="rounded-md border border-neutral-200 px-2 py-0.5 font-mono text-[11px] font-semibold text-neutral-700 dark:border-neutral-800 dark:text-neutral-300"
        >
          {speed}x
        </button>
      </div>

      <div className="my-4 flex h-14 items-end gap-1" role="slider" aria-label="Audio waveform scrub" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} tabIndex={0}>
        {BARS.map((h, idx) => {
          const barPct = (idx / BARS.length) * 100
          const active = barPct <= progress
          return (
            <button
              key={idx}
              type="button"
              aria-label={`Jump to ${Math.round(barPct)}%`}
              onClick={() => setProgress(barPct)}
              className={`flex-1 rounded-full transition-all ${
                active ? "bg-sky-500" : "bg-neutral-200 dark:bg-neutral-800"
              }`}
              style={{ height: `${h}%` }}
            />
          )
        })}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => setPlaying((p) => !p)}
            className="flex size-9 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4 ml-0.5" />}
          </button>
          <button
            type="button"
            aria-label={muted ? "Unmute" : "Mute"}
            onClick={() => setMuted((m) => !m)}
            className="flex size-8 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 dark:border-neutral-800 dark:text-neutral-300"
          >
            {muted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
          </button>
        </div>
        <span className="font-mono text-xs text-neutral-500">
          {fmt(elapsed)} / {fmt(durationSeconds)}
        </span>
      </div>
    </div>
  )
}
