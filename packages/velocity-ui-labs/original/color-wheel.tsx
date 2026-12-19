"use client"

import * as React from "react"

export interface ColorWheelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: number
  defaultValue?: number
  onChange?: (hue: number) => void
  onChangeEnd?: (hue: number) => void
  size?: number
  thickness?: number
  saturation?: number
  lightness?: number
  showSwatch?: boolean
  disabled?: boolean
}

function normalizeHue(deg: number) {
  return ((Math.round(deg) % 360) + 360) % 360
}

/** Accessible 360-degree circular hue ring picker with pointer capture, keyboard stepping and center preview swatch. */
export function ColorWheel({
  value,
  defaultValue = 210,
  onChange,
  onChangeEnd,
  size = 156,
  thickness = 18,
  saturation = 86,
  lightness = 56,
  showSwatch = true,
  disabled = false,
  className,
  ...props
}: ColorWheelProps) {
  const [internal, setInternal] = React.useState(() => normalizeHue(defaultValue))
  const hue = value !== undefined ? normalizeHue(value) : internal
  const ringRef = React.useRef<HTMLDivElement>(null)
  const dragging = React.useRef(false)

  const commit = (next: number, end = false) => {
    if (disabled) return
    const norm = normalizeHue(next)
    if (value === undefined) setInternal(norm)
    onChange?.(norm)
    if (end) onChangeEnd?.(norm)
  }

  const fromPoint = (clientX: number, clientY: number, end = false) => {
    const el = ringRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const rad = Math.atan2(clientY - (rect.top + rect.height / 2), clientX - (rect.left + rect.width / 2))
    const deg = (rad * 180) / Math.PI + 90
    commit(deg, end)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return
    const step = e.shiftKey ? 15 : 3
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault()
      commit(hue + step, true)
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault()
      commit(hue - step, true)
    } else if (e.key === "Home") {
      e.preventDefault()
      commit(0, true)
    } else if (e.key === "End") {
      e.preventDefault()
      commit(359, true)
    }
  }

  const radius = size / 2 - thickness / 2
  const theta = ((hue - 90) * Math.PI) / 180
  const thumbX = size / 2 + Math.cos(theta) * radius
  const thumbY = size / 2 + Math.sin(theta) * radius
  const hslColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`

  return (
    <div className={["inline-flex flex-col items-center gap-2", className].filter(Boolean).join(" ")} {...props}>
      <div
        ref={ringRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label="Hue angle"
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={hue}
        aria-valuetext={`${hue} degrees`}
        aria-disabled={disabled || undefined}
        onPointerDown={(e) => {
          if (disabled) return
          dragging.current = true
          e.currentTarget.setPointerCapture(e.pointerId)
          fromPoint(e.clientX, e.clientY)
        }}
        onPointerMove={(e) => dragging.current && fromPoint(e.clientX, e.clientY)}
        onPointerUp={(e) => {
          if (!dragging.current) return
          dragging.current = false
          fromPoint(e.clientX, e.clientY, true)
        }}
        onKeyDown={onKeyDown}
        style={{
          width: size,
          height: size,
          background:
            "conic-gradient(from 0deg, hsl(0,100%,50%), hsl(60,100%,50%), hsl(120,100%,50%), hsl(180,100%,50%), hsl(240,100%,50%), hsl(300,100%,50%), hsl(360,100%,50%))",
        }}
        className={[
          "relative flex select-none items-center justify-center rounded-full shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-white",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-crosshair",
        ].join(" ")}
      >
        <div
          style={{ width: size - thickness * 2, height: size - thickness * 2 }}
          className="flex items-center justify-center rounded-full bg-white shadow-inner dark:bg-neutral-950"
        >
          {showSwatch ? (
            <div className="flex flex-col items-center gap-1">
              <span
                className="size-8 rounded-full border border-black/10 shadow-xs dark:border-white/15"
                style={{ backgroundColor: hslColor }}
              />
              <span className="font-mono text-[11px] text-neutral-600 dark:text-neutral-300">{hue}°</span>
            </div>
          ) : null}
        </div>

        <span
          aria-hidden="true"
          style={{ left: thumbX, top: thumbY, backgroundColor: hslColor }}
          className="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-md"
        />
      </div>
    </div>
  )
}
