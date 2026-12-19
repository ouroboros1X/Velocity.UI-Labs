"use client"

import * as React from "react"

export interface IconCloudItem {
  id: string
  label: string
  node?: React.ReactNode
}

export interface IconCloudProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: readonly IconCloudItem[]
  radius?: number
  speed?: number
  interactive?: boolean
  paused?: boolean
  onSelect?: (item: IconCloudItem) => void
}

/** Interactive 3D Fibonacci-sphere cloud of tags, icons or avatars with pointer-steered orbit and depth scaling. */
export function IconCloud({
  items,
  radius = 110,
  speed = 0.45,
  interactive = true,
  paused = false,
  onSelect,
  className,
  style,
  ...props
}: IconCloudProps) {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const [angles, setAngles] = React.useState({ rx: 0.25, ry: 0.25 })
  const vel = React.useRef({ vx: 0.008 * speed, vy: 0.012 * speed })

  const baseCoords = React.useMemo(() => {
    const n = Math.max(1, items.length)
    const golden = Math.PI * (3 - Math.sqrt(5))
    return items.map((item, i) => {
      const y = 1 - (i / Math.max(1, n - 1)) * 2
      const r = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = golden * i
      return {
        item,
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
      }
    })
  }, [items])

  React.useEffect(() => {
    if (paused) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduced.matches) return
    let frame = 0
    const tick = () => {
      setAngles((prev) => ({
        rx: prev.rx + vel.current.vx,
        ry: prev.ry + vel.current.vy,
      }))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [paused])

  const cx = Math.cos(angles.rx)
  const sx = Math.sin(angles.rx)
  const cy = Math.cos(angles.ry)
  const sy = Math.sin(angles.ry)

  return (
    <div
      ref={hostRef}
      onPointerMove={(e) => {
        if (!interactive || e.pointerType === "touch") return
        const r = e.currentTarget.getBoundingClientRect()
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5
        const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5
        vel.current = { vx: ny * 0.03 * speed, vy: nx * 0.035 * speed }
      }}
      onPointerLeave={() => {
        vel.current = { vx: 0.008 * speed, vy: 0.012 * speed }
      }}
      className={[
        "relative flex items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ height: radius * 2 + 64, ...style }}
      {...props}
    >
      {baseCoords.map((pt) => {
        // Rotate Y then X
        const x1 = pt.x * cy - pt.z * sy
        const z1 = pt.x * sy + pt.z * cy
        const y2 = pt.y * cx - z1 * sx
        const z2 = pt.y * sx + z1 * cx
        const scale = 0.65 + ((z2 + 1) / 2) * 0.55
        const opacity = 0.3 + ((z2 + 1) / 2) * 0.7

        return (
          <button
            key={pt.item.id}
            type="button"
            onClick={() => onSelect?.(pt.item)}
            style={{
              transform: `translate3d(${(x1 * radius).toFixed(1)}px, ${(y2 * radius).toFixed(1)}px, 0) scale(${scale.toFixed(2)})`,
              opacity,
              zIndex: Math.round((z2 + 1) * 50),
            }}
            className="absolute inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/95 px-2.5 py-1 text-xs font-medium text-neutral-900 shadow-xs transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900/95 dark:text-neutral-100 dark:hover:border-neutral-600"
          >
            {pt.item.node}
            <span>{pt.item.label}</span>
          </button>
        )
      })}
    </div>
  )
}
