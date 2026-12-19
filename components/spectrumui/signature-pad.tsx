"use client"

import * as React from "react"
import { Eraser, Play, Undo2 } from "lucide-react"

export interface SignaturePadProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: "draw" | "replay"
  strokeColor?: string
  strokeWidth?: number
  replayPath?: string
  onSignatureChange?: (paths: string[]) => void
}

const DEFAULT_REPLAY_PATH =
  "M 24 72 C 32 30, 56 26, 48 72 C 42 96, 70 46, 86 58 C 98 66, 94 78, 114 60 C 128 48, 134 74, 152 62 C 170 50, 186 72, 224 58"

/** Ink signature surface supporting smooth pointer drawing with undo/clear and animated ink-write replay mode. */
export function SignaturePad({
  mode = "draw",
  strokeColor = "currentColor",
  strokeWidth = 2.4,
  replayPath = DEFAULT_REPLAY_PATH,
  onSignatureChange,
  className,
  ...props
}: SignaturePadProps) {
  const svgRef = React.useRef<SVGSVGElement>(null)
  const [paths, setPaths] = React.useState<string[]>([])
  const [current, setCurrent] = React.useState<string>("")
  const [replayEpoch, setReplayEpoch] = React.useState(0)
  const drawing = React.useRef(false)

  const pointOf = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current
    if (!svg) return { x: 0, y: 0 }
    const rect = svg.getBoundingClientRect()
    return {
      x: Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * 320 * 10) / 10,
      y: Math.round(((e.clientY - rect.top) / Math.max(1, rect.height)) * 120 * 10) / 10,
    }
  }

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (mode !== "draw") return
    drawing.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    const pt = pointOf(e)
    setCurrent(`M ${pt.x} ${pt.y}`)
  }

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawing.current || mode !== "draw") return
    const pt = pointOf(e)
    setCurrent((prev) => `${prev} L ${pt.x} ${pt.y}`)
  }

  const finishStroke = () => {
    if (!drawing.current) return
    drawing.current = false
    if (current) {
      const next = [...paths, current]
      setPaths(next)
      setCurrent("")
      onSignatureChange?.(next)
    }
  }

  return (
    <div
      className={[
        "w-full overflow-hidden rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-xs dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="relative">
        <svg
          ref={svgRef}
          viewBox="0 0 320 120"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          aria-label={mode === "replay" ? "Animated signature" : "Draw signature here"}
          className={`h-36 w-full touch-none select-none ${mode === "draw" ? "cursor-crosshair" : ""}`}
        >
          <line x1={20} y1={94} x2={300} y2={94} stroke="currentColor" strokeOpacity={0.14} strokeDasharray="4 4" />
          {mode === "replay" ? (
            <path
              key={replayEpoch}
              d={replayPath}
              fill="none"
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="1"
              className="vui-signature-draw"
            />
          ) : (
            <>
              {paths.map((d, i) => (
                <path key={i} d={d} fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
              ))}
              {current ? (
                <path d={current} fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
              ) : null}
            </>
          )}
        </svg>
        {mode === "draw" && paths.length === 0 && !current ? (
          <span className="pointer-events-none absolute inset-x-0 bottom-8 text-center text-[11px] text-neutral-400">
            Sign above the line
          </span>
        ) : null}
      </div>

      <div className="flex items-center justify-between border-t border-neutral-200 bg-neutral-50/70 px-3 py-2 text-xs dark:border-neutral-800 dark:bg-neutral-900/50">
        <span className="text-[11px] text-neutral-500">
          {mode === "replay" ? "Animated ink replay" : `${paths.length} ${paths.length === 1 ? "stroke" : "strokes"}`}
        </span>
        <div className="flex items-center gap-1.5">
          {mode === "replay" ? (
            <button
              type="button"
              onClick={() => setReplayEpoch((v) => v + 1)}
              className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-[11px] hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950"
            >
              <Play className="size-3" /> Replay
            </button>
          ) : (
            <>
              <button
                type="button"
                disabled={paths.length === 0}
                onClick={() => {
                  const next = paths.slice(0, -1)
                  setPaths(next)
                  onSignatureChange?.(next)
                }}
                className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white px-2 py-1 text-[11px] disabled:opacity-40 dark:border-neutral-700 dark:bg-neutral-950"
              >
                <Undo2 className="size-3" /> Undo
              </button>
              <button
                type="button"
                disabled={paths.length === 0}
                onClick={() => {
                  setPaths([])
                  onSignatureChange?.([])
                }}
                className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white px-2 py-1 text-[11px] disabled:opacity-40 dark:border-neutral-700 dark:bg-neutral-950"
              >
                <Eraser className="size-3" /> Clear
              </button>
            </>
          )}
        </div>
      </div>
      <style>{`
        @keyframes vui-sign-ink { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
        .vui-signature-draw { animation: vui-sign-ink 1.5s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        @media (prefers-reduced-motion: reduce) { .vui-signature-draw { animation: none !important; stroke-dashoffset: 0 !important; } }
      `}</style>
    </div>
  )
}
