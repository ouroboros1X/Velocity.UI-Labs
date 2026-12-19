"use client"

import * as React from "react"

export interface SpinHotspot {
  id: string
  label: string
  detail: string
  angleDeg: number
}

export interface SpinViewer3DProps extends React.HTMLAttributes<HTMLDivElement> {
  hotspots?: SpinHotspot[]
  accentColor?: string
}

const DEFAULT_HOTSPOTS: SpinHotspot[] = [
  { id: "optic", label: "Anodized Shell", detail: "Bead-blasted 6061 aluminum enclosure", angleDeg: 30 },
  { id: "core", label: "Neural Core", detail: "Low-latency Canvas2D render pipeline", angleDeg: 150 },
  { id: "port", label: "USB-C Dock", detail: "Single-cable telemetry & power", angleDeg: 270 },
]

/** Drag-to-orbit 3D wireframe product viewer with inertia rotation, angle telemetry and pinned feature hotspots. */
export function SpinViewer3D({
  hotspots = DEFAULT_HOTSPOTS,
  accentColor = "#38bdf8",
  className,
  ...props
}: SpinViewer3DProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const [angle, setAngle] = React.useState(32)
  const [activeSpot, setActiveSpot] = React.useState<string>(hotspots[0]?.id ?? "")
  const dragRef = React.useRef({ active: false, lastX: 0 })

  React.useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const ctx = cv.getContext("2d")
    if (!ctx) return
    const w = 320
    const h = 210
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    cv.width = w * dpr
    cv.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)

    const rad = (angle * Math.PI) / 180
    const cos = Math.cos(rad)
    const sin = Math.sin(rad)
    const cx = w * 0.5
    const cy = h * 0.5

    // Project 3D beveled chassis wireframe
    const pts = [
      [-64, -36, -38], [64, -36, -38], [64, 36, -38], [-64, 36, -38],
      [-64, -36, 38], [64, -36, 38], [64, 36, 38], [-64, 36, 38],
    ].map(([x, y, z]) => {
      const rx = x * cos - z * sin
      const rz = z * cos + x * sin
      const tiltY = y * 0.94 - rz * 0.28
      const sc = 240 / (260 - rz)
      return [cx + rx * sc, cy + tiltY * sc] as const
    })

    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ]
    ctx.strokeStyle = accentColor
    ctx.lineWidth = 1.6
    ctx.globalAlpha = 0.85
    for (const [a, b] of edges) {
      ctx.beginPath()
      ctx.moveTo(pts[a][0], pts[a][1])
      ctx.lineTo(pts[b][0], pts[b][1])
      ctx.stroke()
    }
    ctx.globalAlpha = 1
  }, [angle, accentColor])

  const selected = hotspots.find((h) => h.id === activeSpot) ?? hotspots[0]

  return (
    <div
      className={[
        "mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 p-4 text-white dark:border-neutral-800",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
        <span>360° PRODUCT VIEWER</span>
        <span>{((Math.round(angle) % 360) + 360) % 360}°</span>
      </div>

      <div
        onPointerDown={(e) => {
          dragRef.current = { active: true, lastX: e.clientX }
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return
          const dx = e.clientX - dragRef.current.lastX
          dragRef.current.lastX = e.clientX
          setAngle((a) => a + dx * 0.9)
        }}
        onPointerUp={() => {
          dragRef.current.active = false
        }}
        onPointerLeave={() => {
          dragRef.current.active = false
        }}
        className="relative flex cursor-grab items-center justify-center py-2 active:cursor-grabbing"
      >
        <canvas ref={canvasRef} className="h-[210px] w-[320px]" />
      </div>

      <div className="flex flex-wrap justify-center gap-1.5 pb-2">
        {hotspots.map((spot) => (
          <button
            key={spot.id}
            type="button"
            onClick={() => {
              setActiveSpot(spot.id)
              setAngle(spot.angleDeg)
            }}
            className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
              activeSpot === spot.id
                ? "bg-sky-500 text-white"
                : "border border-neutral-800 bg-neutral-900 text-neutral-300 hover:bg-neutral-800"
            }`}
          >
            {spot.label}
          </button>
        ))}
      </div>

      {selected ? (
        <p className="text-center text-xs text-neutral-400">{selected.detail}</p>
      ) : null}
    </div>
  )
}
