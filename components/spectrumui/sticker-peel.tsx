"use client"

import * as React from "react"

export interface StickerPeelProps {
  children: React.ReactNode
  revealed: React.ReactNode
  finish?: "matte" | "gloss" | "foil"
  className?: string
  onPeelChange?: (peeled: boolean) => void
}

type Corner = "tl" | "tr" | "bl" | "br"

// Clip a unit square to the unpeeled side of a diagonal crease.
function peelGeometry(corner: Corner, amount: number) {
  const threshold = amount * 2
  const square = [[0, 0], [1, 0], [1, 1], [0, 1]]
  const front: number[][] = []
  const flap: number[][] = []
  for (let i = 0; i < square.length; i++) {
    const a = square[i], b = square[(i + 1) % square.length]
    const da = a[0] + a[1] - threshold, db = b[0] + b[1] - threshold
    if (da >= 0) front.push(a)
    else flap.push(a)
    if ((da < 0) !== (db < 0)) {
      const t = da / (da - db)
      const point = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
      front.push(point)
      flap.push(point)
    }
  }
  const orient = ([x, y]: number[]) => [
    corner.endsWith("r") ? 1 - x : x,
    corner.startsWith("b") ? 1 - y : y,
  ]
  const percent = (points: number[][]) => points.map(p => {
    const [x, y] = orient(p)
    return `${x * 100}% ${y * 100}%`
  }).join(",")
  return {
    front: front.length ? `polygon(${percent(front)})` : "polygon(0 0,0 0,0 0)",
    flap: flap.map(([x, y]) => orient([threshold - y, threshold - x]).map(n => n * 100).join(",")).join(" "),
  }
}

/** Peel a sticker from any corner to expose the content underneath. */
export function StickerPeel({ children, revealed, finish = "gloss", className = "", onPeelChange }: StickerPeelProps) {
  const gradientId = React.useId().replace(/:/g, "")
  const host = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<{ id: number; x: number; y: number; width: number; height: number } | null>(null)
  const [corner, setCorner] = React.useState<Corner>("tl")
  const [amount, setAmount] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const [peeled, setPeeled] = React.useState(false)
  const geometry = peelGeometry(corner, amount)
  const commit = (next: boolean) => {
    setPeeled(next)
    setAmount(next ? 1 : 0)
    onPeelChange?.(next)
  }
  return <div className={`w-full max-w-sm ${className}`}>
    <div ref={host} className="relative aspect-[5/3] overflow-hidden rounded-xl border border-zinc-300 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900">
      <div inert={!peeled} aria-hidden={!peeled} className="absolute inset-0 grid place-items-center p-4 text-zinc-800 dark:text-zinc-100">{revealed}</div>
      {!peeled && <>
        <div className="absolute inset-0 grid touch-none select-none place-items-center overflow-hidden p-4"
          style={{
            clipPath: geometry.front,
            background: finish === "foil" ? "linear-gradient(125deg,#edb5a1,#bdd8d1,#b6b5e1,#f1d69d)" :
              finish === "gloss" ? "linear-gradient(155deg,#ffbc78,#f47b32 55%,#cb4c1f)" : "#ec813e",
            color: "#24150e",
          }}
          onPointerDown={e => {
            if (e.button !== 0 || !host.current) return
            const r = host.current.getBoundingClientRect()
            const x = e.clientX - r.left, y = e.clientY - r.top
            const c = ((y < r.height / 2 ? "t" : "b") + (x < r.width / 2 ? "l" : "r")) as Corner
            setCorner(c)
            drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, width: r.width, height: r.height }
            setDragging(true)
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={e => {
            const d = drag.current
            if (!d || d.id !== e.pointerId) return
            const dx = (e.clientX - d.x) / d.width * (corner.endsWith("r") ? -1 : 1)
            const dy = (e.clientY - d.y) / d.height * (corner.startsWith("b") ? -1 : 1)
            setAmount(Math.max(0, Math.min(1, (dx + dy) * 0.85)))
          }}
          onPointerUp={e => {
            if (drag.current?.id !== e.pointerId) return
            drag.current = null
            setDragging(false)
            commit(amount > 0.45)
          }}
          onPointerCancel={() => { drag.current = null; setDragging(false); commit(false) }}>
          {children}
        </div>
        {amount > 0 && <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
          <defs><linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#fff3dc" /><stop offset=".55" stopColor="#d6c0a9" /><stop offset="1" stopColor="#8d7564" />
          </linearGradient></defs>
          <polygon points={geometry.flap} fill={`url(#${gradientId})`} stroke="#927c68" strokeWidth=".3" />
        </svg>}
      </>}
    </div>
    <div className="mt-2 flex items-center justify-between gap-3 text-xs text-zinc-500">
      <span>{dragging ? "Release to finish" : peeled ? "Sticker removed" : "Drag inward from a corner"}</span>
      <button type="button" className="rounded-md border border-zinc-400 px-2 py-1 text-zinc-700 focus-visible:outline-2 dark:text-zinc-200"
        onClick={() => commit(!peeled)}>{peeled ? "Reset" : "Peel off"}</button>
    </div>
  </div>
}
