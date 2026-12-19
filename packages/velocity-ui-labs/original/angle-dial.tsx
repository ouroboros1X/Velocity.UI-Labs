"use client"

import * as React from "react"

export interface AngleDialMark {
  value: number
  label?: string
}

export interface AngleDialProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  onChangeEnd?: (value: number) => void
  size?: number
  step?: number
  marks?: readonly AngleDialMark[]
  restrictToMarks?: boolean
  formatLabel?: (value: number) => string
  label?: string
  disabled?: boolean
}

function normalizeDeg(v: number) {
  return ((Math.round(v) % 360) + 360) % 360
}

/** Accessible rotary angle and instrument dial supporting pointer drag, wheel and arrow-key control. */
export function AngleDial({
  value,
  defaultValue = 45,
  onChange,
  onChangeEnd,
  size = 112,
  step = 1,
  marks,
  restrictToMarks = false,
  formatLabel = (v) => `${v}°`,
  label = "Angle",
  disabled = false,
  className,
  ...props
}: AngleDialProps) {
  const [internal, setInternal] = React.useState(() => normalizeDeg(defaultValue))
  const current = value !== undefined ? normalizeDeg(value) : internal
  const dialRef = React.useRef<HTMLDivElement>(null)
  const dragging = React.useRef(false)

  const snapValue = React.useCallback(
    (raw: number) => {
      const norm = normalizeDeg(raw)
      if (restrictToMarks && marks && marks.length > 0) {
        let best = marks[0].value
        let bestDist = 360
        for (const m of marks) {
          const d = Math.min(Math.abs(norm - m.value), 360 - Math.abs(norm - m.value))
          if (d < bestDist) {
            bestDist = d
            best = m.value
          }
        }
        return normalizeDeg(best)
      }
      const s = Math.max(1, step)
      return normalizeDeg(Math.round(norm / s) * s)
    },
    [marks, restrictToMarks, step],
  )

  const commit = React.useCallback(
    (next: number, end = false) => {
      if (disabled) return
      const snapped = snapValue(next)
      if (value === undefined) setInternal(snapped)
      onChange?.(snapped)
      if (end) onChangeEnd?.(snapped)
    },
    [disabled, onChange, onChangeEnd, snapValue, value],
  )

  const updateFromClient = React.useCallback(
    (clientX: number, clientY: number, end = false) => {
      const el = dialRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const rad = Math.atan2(clientY - cy, clientX - cx)
      const deg = (rad * 180) / Math.PI + 90
      commit(deg, end)
    },
    [commit],
  )

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    updateFromClient(e.clientX, e.clientY)
  }
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return
    updateFromClient(e.clientX, e.clientY)
  }
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return
    dragging.current = false
    updateFromClient(e.clientX, e.clientY, true)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return
    const delta = e.shiftKey ? 15 : Math.max(1, step)
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault()
      commit(current + delta, true)
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault()
      commit(current - delta, true)
    } else if (e.key === "Home") {
      e.preventDefault()
      commit(0, true)
    } else if (e.key === "End") {
      e.preventDefault()
      commit(359, true)
    }
  }

  const theta = ((current - 90) * Math.PI) / 180
  const thumbRadius = size * 0.36
  const thumbX = size / 2 + Math.cos(theta) * thumbRadius
  const thumbY = size / 2 + Math.sin(theta) * thumbRadius

  return (
    <div className={["inline-flex flex-col items-center gap-2", className].filter(Boolean).join(" ")} {...props}>
      <div
        ref={dialRef}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={current}
        aria-valuetext={formatLabel(current)}
        aria-disabled={disabled || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onKeyDown={onKeyDown}
        style={{ width: size, height: size }}
        className={[
          "relative flex select-none items-center justify-center rounded-full border border-neutral-300 bg-neutral-50 shadow-inner transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:focus-visible:ring-white",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-grab active:cursor-grabbing",
        ].join(" ")}
      >
        <svg viewBox={`0 0 ${size} ${size}`} className="pointer-events-none absolute inset-0" aria-hidden="true">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={size * 0.44}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.1}
            strokeWidth={1.5}
          />
          {marks?.map((m) => {
            const rad = ((m.value - 90) * Math.PI) / 180
            const x1 = size / 2 + Math.cos(rad) * (size * 0.41)
            const y1 = size / 2 + Math.sin(rad) * (size * 0.41)
            const x2 = size / 2 + Math.cos(rad) * (size * 0.47)
            const y2 = size / 2 + Math.sin(rad) * (size * 0.47)
            return <line key={m.value} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity={0.4} strokeWidth={1.5} />
          })}
          <line
            x1={size / 2}
            y1={size / 2}
            x2={thumbX}
            y2={thumbY}
            stroke="currentColor"
            strokeOpacity={0.35}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>

        <span
          aria-hidden="true"
          style={{ left: thumbX, top: thumbY }}
          className="pointer-events-none absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-neutral-900 shadow-sm dark:border-neutral-900 dark:bg-white"
        />

        <span className="font-mono text-sm font-semibold tabular-nums text-neutral-900 dark:text-neutral-100">
          {formatLabel(current)}
        </span>
      </div>
      {label ? <span className="text-xs text-neutral-600 dark:text-neutral-400">{label}</span> : null}
    </div>
  )
}
