"use client"

import * as React from "react"

export type CursorSuiteMode =
  | "drafting"
  | "glass"
  | "gyroscope"
  | "collaborator"
  | "smooth"
  | "confetti"
  | "ascii"
  | "blob"
  | "target"
  | "crosshair"
  | "pixel"
  | "ghost"

export interface CursorSuiteProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: CursorSuiteMode
  label?: string
  accentColor?: string
  children: React.ReactNode
}

/** Scoped interactive custom cursor showcase supporting drafting crosshairs, refractive lens, directional gyroscope, collaborator pointer, spring ring, confetti bursts and ASCII trail. */
export function CursorSuite({
  mode = "drafting",
  label = "Alex · Design",
  accentColor = "#38bdf8",
  className,
  children,
  onPointerMove,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  ...props
}: CursorSuiteProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const [pos, setPos] = React.useState<{ x: number; y: number; active: boolean }>({
    x: 160,
    y: 110,
    active: false,
  })
  const [measureStart, setMeasureStart] = React.useState<{ x: number; y: number } | null>(null)
  const [angle, setAngle] = React.useState(-35)
  const [trail, setTrail] = React.useState<{ id: number; x: number; y: number; ch: string; c: string }[]>([])
  const [locked, setLocked] = React.useState<{ x: number; y: number; width: number; height: number } | null>(null)
  const [burst, setBurst] = React.useState<{ x: number; y: number; id: number } | null>(null)
  const lastRef = React.useRef({ x: 160, y: 110, id: 0 })

  React.useEffect(() => {
    if (!trail.length) return
    const timer = window.setTimeout(() => setTrail(items => items.slice(1)), 65)
    return () => window.clearTimeout(timer)
  }, [trail])

  const palette = ["#38bdf8", "#a855f7", "#34d399", "#fbbf24"]
  const glyphs = ["#", "*", "+", "~", "%", "@"]

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e)
    if (e.pointerType === "touch" || !host.current) return
    const rect = host.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left))
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top))
    if (mode === "target" || mode === "crosshair") {
      const element = e.target instanceof Element ? e.target.closest("a, button, input, select, textarea, [data-cursor-target]") : null
      if (element && host.current.contains(element)) {
        const bounds = element.getBoundingClientRect()
        setLocked({ x: bounds.left - rect.left, y: bounds.top - rect.top, width: bounds.width, height: bounds.height })
      } else setLocked(null)
    }
    const dx = x - lastRef.current.x
    const dy = y - lastRef.current.y
    if (Math.hypot(dx, dy) > 2) {
      setAngle((Math.atan2(dy, dx) * 180) / Math.PI + 90)
    }
    if ((mode === "confetti" || mode === "ascii" || mode === "pixel" || mode === "ghost") && Math.hypot(dx, dy) > 10) {
      const nextId = ++lastRef.current.id
      const entry = {
        id: nextId,
        x,
        y,
        ch: glyphs[nextId % glyphs.length],
        c: palette[nextId % palette.length],
      }
      setTrail((prev) => [...prev.slice(-16), entry])
    }
    lastRef.current.x = x
    lastRef.current.y = y
    setPos({ x, y, active: true })
  }

  return (
    <div
      ref={host}
      onPointerMove={handleMove}
      onPointerDown={(e) => {
        onPointerDown?.(e)
        if (mode === "blob" && e.pointerType !== "touch" && host.current) {
          const rect = host.current.getBoundingClientRect()
          setBurst({ x: e.clientX - rect.left, y: e.clientY - rect.top, id: ++lastRef.current.id })
        }
        if (mode === "drafting" && host.current) {
          const rect = host.current.getBoundingClientRect()
          setMeasureStart({ x: e.clientX - rect.left, y: e.clientY - rect.top })
        }
      }}
      onPointerUp={(e) => {
        onPointerUp?.(e)
        setMeasureStart(null)
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        setPos((p) => ({ ...p, active: false }))
        setMeasureStart(null)
        setLocked(null)
        setBurst(null)
      }}
      className={[
        "relative overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
        pos.active ? "cursor-none" : "cursor-default",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
      {mode === "blob" && pos.active ? <LiquidCursor x={pos.x} y={pos.y} color={accentColor} burst={burst} /> : null}

      {pos.active && mode === "target" && locked && (
        <div aria-hidden="true" className="pointer-events-none absolute transition-[left,top,width,height] duration-150 motion-reduce:transition-none"
          style={{ left: locked.x, top: locked.y, width: locked.width, height: locked.height, color: accentColor }}>
          {["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "left-0 bottom-0 border-l-2 border-b-2", "right-0 bottom-0 border-r-2 border-b-2"].map(c =>
            <span key={c} className={`absolute size-3 border-current ${c}`} />)}
        </div>
      )}
      {pos.active && mode === "target" && !locked && (
        <span aria-hidden="true" className="pointer-events-none absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
          style={{ left: pos.x, top: pos.y, borderColor: accentColor }} />
      )}
      {pos.active && mode === "crosshair" && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ color: accentColor }}>
          <span className="absolute inset-y-0 w-px bg-current opacity-40" style={{ left: pos.x }} />
          <span className="absolute inset-x-0 h-px bg-current opacity-40" style={{ top: pos.y }} />
          <span className="absolute rounded bg-neutral-900 px-2 py-1 font-mono text-[10px] text-white" style={{ left: Math.max(0, pos.x - 36), top: Math.max(0, pos.y - 26) }}>
            {Math.round(pos.x)}, {Math.round(pos.y)}{locked ? ` · ${Math.round(locked.width)}×${Math.round(locked.height)}` : ""}
          </span>
        </div>
      )}

      {/* Trail Particles */}
      {(mode === "confetti" || mode === "ascii" || mode === "pixel" || mode === "ghost") &&
        trail.map((item) => (
          <span
            key={item.id}
            aria-hidden="true"
            className={mode === "ghost" ? "velocity-cursor-ghost pointer-events-none absolute size-8 rounded-full blur-md" : mode === "pixel" ? "velocity-cursor-pixel pointer-events-none absolute size-3 rounded-sm" : "pointer-events-none absolute font-mono text-xs font-bold transition-opacity duration-500"}
            style={{ left: item.x, top: item.y, color: item.c, backgroundColor: mode === "pixel" || mode === "ghost" ? item.c : undefined, transform: "translate(-50%, -50%)" }}
          >
            {mode === "ascii" ? item.ch : mode === "pixel" || mode === "ghost" ? "" : "▪"}
          </span>
        ))}

      {mode === "pixel" && <style>{`@keyframes velocity-cursor-pixel { 0% { opacity: .9; translate: 0 0; scale: 1 } 100% { opacity: 0; translate: 0 32px; scale: .2 } } .velocity-cursor-pixel { animation: velocity-cursor-pixel 800ms ease-out forwards } @media(prefers-reduced-motion: reduce) { .velocity-cursor-pixel { display: none } }`}</style>}

      {mode === "ghost" && <style>{`@keyframes velocity-cursor-ghost { from { opacity: .6; translate: 0 0; scale: .6 } to { opacity: 0; translate: 12px -45px; scale: 1.8 } } .velocity-cursor-ghost { animation: velocity-cursor-ghost 900ms ease-out forwards } @media(prefers-reduced-motion: reduce) { .velocity-cursor-ghost { display: none } }`}</style>}

      {/* Drafting Rulers + Drag Measure */}
      {pos.active && mode === "drafting" ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-y-0 w-px bg-sky-500/40" style={{ left: pos.x }} />
          <div className="absolute inset-x-0 h-px bg-sky-500/40" style={{ top: pos.y }} />
          {measureStart ? (
            <div
              className="absolute border border-sky-400 bg-sky-500/10"
              style={{
                left: Math.min(measureStart.x, pos.x),
                top: Math.min(measureStart.y, pos.y),
                width: Math.abs(pos.x - measureStart.x),
                height: Math.abs(pos.y - measureStart.y),
              }}
            />
          ) : null}
          <span
            className="absolute rounded bg-neutral-900 px-1.5 py-0.5 font-mono text-[10px] text-sky-300 shadow"
            style={{ left: Math.min(pos.x + 10, 220), top: Math.max(8, pos.y - 24) }}
          >
            {measureStart
              ? `${Math.round(Math.abs(pos.x - measureStart.x))}×${Math.round(Math.abs(pos.y - measureStart.y))}`
              : `${Math.round(pos.x)}, ${Math.round(pos.y)}`}
          </span>
        </div>
      ) : null}

      {/* Floating Cursor Visuals */}
      {pos.active && mode === "glass" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute size-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 bg-white/10 shadow-lg backdrop-blur-[2px]"
          style={{ left: pos.x, top: pos.y, boxShadow: `0 0 24px ${accentColor}33` }}
        />
      ) : null}

      {pos.active && mode === "smooth" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-100 ease-out"
          style={{ left: pos.x, top: pos.y, borderColor: accentColor }}
        >
          <span
            className="absolute left-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
        </div>
      ) : null}

      {pos.active && mode === "gyroscope" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute size-6 -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
          style={{ left: pos.x, top: pos.y, transform: `translate(-50%, -50%) rotate(${angle}deg)` }}
        >
          <polygon points="12,2 20,21 12,17 4,21" fill={accentColor} />
        </svg>
      ) : null}

      {pos.active && mode === "collaborator" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute flex items-start gap-1"
          style={{ left: pos.x, top: pos.y }}
        >
          <svg viewBox="0 0 20 20" className="size-4 shrink-0 drop-shadow">
            <path d="M3 2l14 7-6 2-2 6L3 2z" fill={accentColor} />
          </svg>
          <span
            className="mt-2 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white shadow"
            style={{ backgroundColor: accentColor }}
          >
            {label}
          </span>
        </div>
      ) : null}
    </div>
  )
}

/** A damped spring deforms a closed spline along the direction of travel. */
function LiquidCursor({ x, y, color, burst }: {
  x: number
  y: number
  color: string
  burst: { x: number; y: number; id: number } | null
}) {
  const svg = React.useRef<SVGSVGElement>(null)
  const path = React.useRef<SVGPathElement>(null)
  const target = React.useRef({ x, y })
  React.useEffect(() => { target.current = { x, y } }, [x, y])
  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    let px = target.current.x, py = target.current.y, vx = 0, vy = 0
    const draw = () => {
      if (!svg.current || !path.current) return
      if (reduced.matches) {
        px = target.current.x; py = target.current.y; vx = 0; vy = 0
      } else {
        vx = (vx + (target.current.x - px) * 0.18) * 0.72
        vy = (vy + (target.current.y - py) * 0.18) * 0.72
        px += vx; py += vy
      }
      svg.current.style.transform = `translate(${px}px, ${py}px)`
      const stretch = Math.min(0.65, Math.hypot(vx, vy) / 25)
      const angle = Math.atan2(vy, vx)
      const points = Array.from({ length: 12 }, (_, i) => {
        const t = i * Math.PI / 6
        const radius = 19 * (1 + stretch * Math.cos(2 * (t - angle)))
        return [Math.cos(t) * radius, Math.sin(t) * radius]
      })
      let d = `M ${points[0][0]} ${points[0][1]}`
      for (let i = 0; i < points.length; i++) {
        const a = points[(i + 11) % 12], b = points[i], c = points[(i + 1) % 12], e = points[(i + 2) % 12]
        d += ` C ${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6}, ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6}, ${c[0]} ${c[1]}`
      }
      path.current.setAttribute("d", d + " Z")
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [])
  return <>
    <svg ref={svg} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 overflow-visible" width="1" height="1">
      <path ref={path} fill={color} stroke="white" strokeOpacity="0.45" strokeWidth="1.5" />
    </svg>
    {burst && <span key={burst.id} aria-hidden="true" className="pointer-events-none absolute" style={{ left: burst.x, top: burst.y }}>
      {Array.from({ length: 8 }, (_, i) => <span key={i} className="velocity-liquid-drop absolute size-2 rounded-full" style={{
        backgroundColor: color,
        "--dx": `${Math.cos(i * Math.PI / 4) * 42}px`,
        "--dy": `${Math.sin(i * Math.PI / 4) * 42}px`,
      } as React.CSSProperties} />)}
      <style>{`@keyframes velocity-liquid-drop { from { transform: translate(0,0) scale(1); opacity: 1 } to { transform: translate(var(--dx),var(--dy)) scale(0); opacity: 0 } }
      .velocity-liquid-drop { animation: velocity-liquid-drop 450ms ease-out both }
      @media (prefers-reduced-motion: reduce) { .velocity-liquid-drop { display: none } }`}</style>
    </span>}
  </>
}
