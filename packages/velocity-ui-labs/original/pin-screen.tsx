"use client"

import * as React from "react"

export interface PinScreenProps extends React.HTMLAttributes<HTMLDivElement> {
  text?: string
  rows?: number
  cols?: number
  pinColor?: string
  interactive?: boolean
}

const FONT5x7: Record<string, string[]> = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "10001", "01010", "01010", "00100"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"],
}

/** Tactile 3D extruded pin-art display matrix pushing bitmap characters and cursor impressions into raised relief. */
export function PinScreen({
  text = "VUI",
  rows = 11,
  cols = 23,
  pinColor = "#38bdf8",
  interactive = true,
  className,
  onPointerMove,
  onPointerLeave,
  ...props
}: PinScreenProps) {
  const [pointer, setPointer] = React.useState<{ r: number; c: number } | null>(null)
  const chars = text.toUpperCase().slice(0, 4).split("")
  const totalWordWidth = chars.length * 6 - 1
  const startCol = Math.max(0, Math.floor((cols - totalWordWidth) / 2))
  const startRow = Math.max(0, Math.floor((rows - 7) / 2))

  const isRaisedByText = (r: number, c: number) => {
    const gr = r - startRow
    const gc = c - startCol
    if (gr < 0 || gr >= 7 || gc < 0) return false
    const charIdx = Math.floor(gc / 6)
    const inChar = gc % 6
    if (charIdx >= chars.length || inChar >= 5) return false
    const glyph = FONT5x7[chars[charIdx]] ?? FONT5x7["O"]
    return glyph[gr]?.[inChar] === "1"
  }

  return (
    <div
      onPointerMove={(e) => {
        onPointerMove?.(e)
        if (!interactive) return
        const rect = e.currentTarget.getBoundingClientRect()
        const c = Math.floor(((e.clientX - rect.left) / Math.max(1, rect.width)) * cols)
        const r = Math.floor(((e.clientY - rect.top) / Math.max(1, rect.height)) * rows)
        setPointer({ r, c })
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        setPointer(null)
      }}
      className={[
        "grid select-none rounded-2xl border border-neutral-200 bg-neutral-950 p-4 shadow-inner dark:border-neutral-800",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gap: "4px",
      }}
      {...props}
    >
      {Array.from({ length: rows * cols }, (_, idx) => {
        const r = Math.floor(idx / cols)
        const c = idx % cols
        const textPin = isRaisedByText(r, c)
        const dist = pointer ? Math.hypot(r - pointer.r, c - pointer.c) : 99
        const pointerRelief = dist < 2.6 ? Math.max(0, 1 - dist / 2.6) : 0
        const elevation = Math.min(1, (textPin ? 0.85 : 0) + pointerRelief * 0.75)

        return (
          <div
            key={idx}
            className="aspect-square rounded-full transition-transform duration-150"
            style={{
              backgroundColor: elevation > 0.25 ? pinColor : "rgba(148,163,184,0.22)",
              transform: `scale(${0.65 + elevation * 0.45}) translateY(${-elevation * 3}px)`,
              boxShadow:
                elevation > 0.3
                  ? `0 ${Math.round(elevation * 6)}px ${Math.round(elevation * 10)}px rgba(0,0,0,0.55), inset 0 1px 1px rgba(255,255,255,0.6)`
                  : "none",
              opacity: 0.35 + elevation * 0.65,
            }}
          />
        )
      })}
    </div>
  )
}
