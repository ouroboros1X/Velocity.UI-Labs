"use client"

import { useId, useState } from "react"
import { Pause, Play } from "lucide-react"

const colors = [
  ["Polar", "#08071c", "#4038ff", "#8edfff", "#ad64ff"],
  ["Solar", "#210815", "#ff4421", "#fff591", "#ff4588"],
  ["Tidal", "#00191f", "#0085ae", "#c4ff97", "#3af9ca"],
]

export function Lights({ color = 0, paused = false }: { color?: number; paused?: boolean }) {
  const id = useId().replaceAll(":", "")
  const [, base, mid, edge, haze] = colors[color]
  return (
    <svg className="absolute inset-0 size-full" viewBox="0 0 600 360" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id={id + "s"} x1="0" y1="0" x2=".5" y2="1">
          <stop stopColor={base} />
          <stop offset=".38" stopColor={mid} />
          <stop offset=".62" stopColor={edge} />
          <stop offset=".82" stopColor={haze} />
          <stop offset="1" stopColor={base} />
        </linearGradient>
        <linearGradient id={id + "t"} x1="0" x2=".16" y2="1">
          <stop stopColor={edge} />
          <stop offset=".05" stopColor={mid} />
          <stop offset=".58" stopColor={base} />
        </linearGradient>
        <filter id={id + "blur"} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14 8" />
        </filter>
        <filter id={id + "grain"}>
          <feTurbulence baseFrequency=".78" numOctaves="3" stitchTiles="stitch" />
        </filter>
      </defs>
      <rect width="600" height="360" fill={base} />
      <g className="v-lights" style={{ animationPlayState: paused ? "paused" : "running" }}>
        <path
          d="M-140 5C125 445 420 -230 770 70V480H-140Z"
          fill={"url(#" + id + "s)"}
          filter={"url(#" + id + "blur)"}
        />
        <g filter={"url(#" + id + "blur)"}>
          <path
            d="M-140 105Q85 390 345 140T790 -70"
            fill="none"
            stroke={haze}
            strokeWidth="57"
            opacity=".66"
          />
          <path d="M-140 162C155 537 410 -36 780 6" fill="none" stroke={edge} strokeWidth="43" />
          <path d="M-140 169C155 555 393 -17 783 10V500H-140Z" fill={"url(#" + id + "t)"} />
          <path d="M-140 339C208 508 386 40 740 84" fill="none" stroke={mid} strokeWidth="64" opacity=".76" />
          <path d="M-140 318C220 679 415 10 740 256V500H-140Z" fill={base} />
        </g>
      </g>
      <rect
        width="100%"
        height="100%"
        filter={"url(#" + id + "grain)"}
        opacity=".22"
        style={{ mixBlendMode: "screen" }}
      />
    </svg>
  )
}

export function Aurora() {
  const [color, set] = useState(0)
  const [paused, pause] = useState(false)
  return (
    <div className="relative isolate size-full overflow-hidden text-white" style={{ minHeight: 400 }}>
      <Lights color={color} paused={paused} />
      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between">
        <div className="flex gap-3 rounded-full bg-black/40 p-3 backdrop-blur">
          {colors.map(([label, , , hex], i) => (
            <button
              key={label}
              aria-label={label}
              aria-pressed={i === color}
              onClick={() => set(i)}
              className="size-4 cursor-pointer rounded-full aria-pressed:ring-2 ring-white ring-offset-2 ring-offset-black"
              style={{ background: hex }}
            />
          ))}
        </div>
        <button
          className="grid size-10 cursor-pointer place-items-center rounded-full bg-black/40 backdrop-blur"
          aria-label={paused ? "Play" : "Pause"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
    </div>
  )
}
