"use client"

import * as React from "react"

export interface MapHub {
  id: string
  label: string
  x: number // 0..100 SVG coordinate
  y: number // 0..50 SVG coordinate
}

export interface MapConnection {
  from: string
  to: string
}

export interface DottedMapProps extends React.HTMLAttributes<HTMLDivElement> {
  hubs?: readonly MapHub[]
  connections?: readonly MapConnection[]
  dotColor?: string
  arcColor?: string
  activeColor?: string
}

const DEFAULT_HUBS: readonly MapHub[] = [
  { id: "sfo", label: "San Francisco", x: 16, y: 20 },
  { id: "nyc", label: "New York", x: 28, y: 19 },
  { id: "lon", label: "London", x: 48, y: 15 },
  { id: "fra", label: "Frankfurt", x: 52, y: 16 },
  { id: "blr", label: "Bengaluru", x: 70, y: 27 },
  { id: "tyo", label: "Tokyo", x: 84, y: 20 },
  { id: "syd", label: "Sydney", x: 86, y: 39 },
]

const DEFAULT_CONNECTIONS: readonly MapConnection[] = [
  { from: "sfo", to: "nyc" },
  { from: "nyc", to: "lon" },
  { from: "lon", to: "blr" },
  { from: "blr", to: "tyo" },
  { from: "fra", to: "syd" },
]

// Approximate continent silhouettes as bounding polygons for clean dot sampling
const LAND_BOXES: readonly [number, number, number, number][] = [
  [10, 10, 32, 24], // N. America
  [24, 26, 36, 44], // S. America
  [44, 10, 60, 21], // Europe
  [45, 21, 61, 40], // Africa
  [58, 10, 88, 30], // Asia
  [78, 33, 92, 43], // Australia
]

function isLand(x: number, y: number) {
  return LAND_BOXES.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1 && Math.sin(x * 0.35 + y * 0.4) > -0.45)
}

/** Dotted SVG world map with animated great-circle signal arcs and interactive city pins. */
export function DottedMap({
  hubs = DEFAULT_HUBS,
  connections = DEFAULT_CONNECTIONS,
  dotColor = "currentColor",
  arcColor = "#38bdf8",
  activeColor = "#a855f7",
  className,
  ...props
}: DottedMapProps) {
  const [activeHub, setActiveHub] = React.useState<string | null>(hubs[0]?.id ?? null)
  const hubMap = React.useMemo(() => new Map(hubs.map((h) => [h.id, h])), [hubs])

  const dots = React.useMemo(() => {
    const pts: Array<[number, number]> = []
    for (let y = 4; y <= 46; y += 2) {
      for (let x = 4; x <= 96; x += 2) {
        if (isLand(x, y)) pts.push([x, y])
      }
    }
    return pts
  }, [])

  return (
    <div
      className={[
        "relative w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <svg viewBox="0 0 100 50" role="img" aria-label="Global signal map" className="w-full h-auto">
        {dots.map(([x, y], idx) => (
          <circle key={idx} cx={x} cy={y} r={0.36} fill={dotColor} fillOpacity={0.22} />
        ))}

        {connections.map((conn, idx) => {
          const a = hubMap.get(conn.from)
          const b = hubMap.get(conn.to)
          if (!a || !b) return null
          const mx = (a.x + b.x) / 2
          const my = Math.min(a.y, b.y) - Math.abs(b.x - a.x) * 0.16
          const d = `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`
          return (
            <g key={`${conn.from}-${conn.to}-${idx}`}>
              <path d={d} fill="none" stroke={arcColor} strokeOpacity={0.25} strokeWidth={0.35} />
              <path
                d={d}
                fill="none"
                stroke={arcColor}
                strokeWidth={0.55}
                strokeDasharray="3 18"
                className="vui-map-arc"
                style={{ animationDelay: `${idx * 0.45}s` }}
              />
            </g>
          )
        })}

        {hubs.map((hub) => {
          const isSelected = activeHub === hub.id
          return (
            <g
              key={hub.id}
              className="cursor-pointer"
              onClick={() => setActiveHub(hub.id)}
              onMouseEnter={() => setActiveHub(hub.id)}
            >
              <circle cx={hub.x} cy={hub.y} r={isSelected ? 1.7 : 1.1} fill={isSelected ? activeColor : arcColor} fillOpacity={0.28} />
              <circle cx={hub.x} cy={hub.y} r={isSelected ? 0.8 : 0.55} fill={isSelected ? activeColor : arcColor} />
            </g>
          )
        })}
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
        <span>Active region: {hubMap.get(activeHub ?? "")?.label ?? "Global"}</span>
        <span className="font-mono text-[11px]">{hubs.length} hubs · {connections.length} links</span>
      </div>
      <style>{`
        @keyframes vui-map-pulse { from { stroke-dashoffset: 21; } to { stroke-dashoffset: 0; } }
        .vui-map-arc { animation: vui-map-pulse 2.4s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .vui-map-arc { animation: none !important; } }
      `}</style>
    </div>
  )
}
