"use client"

import * as React from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { cva, type VariantProps } from "class-variance-authority"
import { Sun, CloudRain, Moon } from "lucide-react"
import { cn } from "../src/utils.js"

/**
 * Returns true once the component has mounted on the client.
 * Prevents SSR/client hydration mismatches for live clocks and relative timers.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])
  return mounted
}

export interface LiveClockSnapshot {
  mounted: boolean
  date: Date
  hours: number
  hours24: number
  minutes: number
  seconds: number
  milliseconds: number
  ampm: "AM" | "PM"
  formatted: string
  formatted24: string
  dayNumber: number
  weekdayShort: string
  weekdayLong: string
  monthShort: string
  monthLong: string
  year: number
}

function readTimeParts(date: Date, timezone?: string) {
  try {
    if (timezone) {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: timezone,
        hour12: false,
        year: "numeric",
        month: "numeric",
        day: "numeric",
        weekday: "long",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }).formatToParts(date)
      const map = new Map(parts.map((p) => [p.type, p.value]))
      const h24 = Number(map.get("hour") ?? date.getHours()) % 24
      const min = Number(map.get("minute") ?? date.getMinutes())
      const sec = Number(map.get("second") ?? date.getSeconds())
      const day = Number(map.get("day") ?? date.getDate())
      const year = Number(map.get("year") ?? date.getFullYear())
      const weekdayLong = map.get("weekday") ?? "Monday"
      const monthLong = new Intl.DateTimeFormat("en-US", { timeZone: timezone, month: "long" }).format(date)
      const monthShort = new Intl.DateTimeFormat("en-US", { timeZone: timezone, month: "short" }).format(date)
      const weekdayShort = new Intl.DateTimeFormat("en-US", { timeZone: timezone, weekday: "short" }).format(date)
      return { h24, min, sec, day, year, weekdayLong, weekdayShort, monthLong, monthShort }
    }
  } catch {
    // Fallback to local time if invalid timezone string is supplied
  }
  const h24 = date.getHours()
  const min = date.getMinutes()
  const sec = date.getSeconds()
  return {
    h24,
    min,
    sec,
    day: date.getDate(),
    year: date.getFullYear(),
    weekdayLong: new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(date),
    weekdayShort: new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date),
    monthLong: new Intl.DateTimeFormat("en-US", { month: "long" }).format(date),
    monthShort: new Intl.DateTimeFormat("en-US", { month: "short" }).format(date),
  }
}

const REFERENCE_DATE = new Date("2026-01-01T09:41:00.000Z")

/**
 * SSR-safe live clock hook with optional timezone and smooth 60fps second sub-ticking.
 */
export function useLiveClock(timezone?: string, smoothSeconds = false): LiveClockSnapshot {
  const mounted = useMounted()
  const [now, setNow] = React.useState<Date>(REFERENCE_DATE)

  React.useEffect(() => {
    setNow(new Date())
    if (smoothSeconds) {
      let frameId = 0
      const tick = () => {
        setNow(new Date())
        frameId = window.requestAnimationFrame(tick)
      }
      frameId = window.requestAnimationFrame(tick)
      return () => window.cancelAnimationFrame(frameId)
    }
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [smoothSeconds, timezone])

  const active = mounted ? now : REFERENCE_DATE
  const p = readTimeParts(active, timezone)
  const ampm: "AM" | "PM" = p.h24 >= 12 ? "PM" : "AM"
  const hours = p.h24 % 12 || 12
  const pad = (n: number) => String(n).padStart(2, "0")

  return {
    mounted,
    date: active,
    hours,
    hours24: p.h24,
    minutes: p.min,
    seconds: p.sec,
    milliseconds: mounted ? active.getMilliseconds() : 0,
    ampm,
    formatted: `${pad(hours)}:${pad(p.min)}:${pad(p.sec)} ${ampm}`,
    formatted24: `${pad(p.h24)}:${pad(p.min)}:${pad(p.sec)}`,
    dayNumber: p.day,
    weekdayShort: p.weekdayShort,
    weekdayLong: p.weekdayLong,
    monthShort: p.monthShort,
    monthLong: p.monthLong,
    year: p.year,
  }
}

export interface StopwatchState {
  elapsedMs: number
  running: boolean
  laps: number[]
  formatted: string
  secondsDecimal: string
  start: () => void
  pause: () => void
  toggle: () => void
  reset: () => void
  lap: () => void
}

function formatMs(ms: number): string {
  const totalCs = Math.floor(ms / 10)
  const cs = totalCs % 100
  const totalSec = Math.floor(totalCs / 100)
  const sec = totalSec % 60
  const min = Math.floor(totalSec / 60)
  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${String(cs).padStart(2, "0")}`
}

/**
 * High-precision performance.now() + requestAnimationFrame stopwatch hook.
 */
export function useStopwatch(initialMs = 0): StopwatchState {
  const [elapsedMs, setElapsedMs] = React.useState(initialMs)
  const [running, setRunning] = React.useState(false)
  const [laps, setLaps] = React.useState<number[]>([])
  const startRef = React.useRef<number>(0)
  const baseRef = React.useRef<number>(initialMs)

  React.useEffect(() => {
    if (!running) return
    startRef.current = performance.now()
    let frame = 0
    const step = () => {
      setElapsedMs(baseRef.current + (performance.now() - startRef.current))
      frame = window.requestAnimationFrame(step)
    }
    frame = window.requestAnimationFrame(step)
    return () => {
      window.cancelAnimationFrame(frame)
      baseRef.current = baseRef.current + (performance.now() - startRef.current)
    }
  }, [running])

  const start = React.useCallback(() => setRunning(true), [])
  const pause = React.useCallback(() => setRunning(false), [])
  const toggle = React.useCallback(() => setRunning((r) => !r), [])
  const reset = React.useCallback(() => {
    setRunning(false)
    baseRef.current = 0
    setElapsedMs(0)
    setLaps([])
  }, [])
  const lap = React.useCallback(() => {
    setLaps((prev) => [elapsedMs, ...prev].slice(0, 8))
  }, [elapsedMs])

  const sec = Math.floor((elapsedMs / 1000) % 60)
  const cs = Math.floor((elapsedMs / 10) % 100)
  const secondsDecimal = `${String(sec).padStart(2, "0")}.${String(cs).padStart(2, "0")}`

  return {
    elapsedMs,
    running,
    laps,
    formatted: formatMs(elapsedMs),
    secondsDecimal,
    start,
    pause,
    toggle,
    reset,
    lap,
  }
}

export interface CountdownState {
  remaining: number
  total: number
  running: boolean
  progress: number
  formatted: string
  start: () => void
  pause: () => void
  toggle: () => void
  reset: (nextSeconds?: number) => void
}

/**
 * Start/pause/reset countdown timer hook with optional completion callback.
 */
export function useCountdown(initialSeconds: number, onComplete?: () => void): CountdownState {
  const [total, setTotal] = React.useState(Math.max(1, initialSeconds))
  const [remaining, setRemaining] = React.useState(Math.max(0, initialSeconds))
  const [running, setRunning] = React.useState(false)
  const cbRef = React.useRef(onComplete)
  cbRef.current = onComplete

  React.useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false)
          cbRef.current?.()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  const start = React.useCallback(() => {
    if (remaining > 0) setRunning(true)
  }, [remaining])
  const pause = React.useCallback(() => setRunning(false), [])
  const toggle = React.useCallback(() => {
    setRunning((r) => (r ? false : remaining > 0))
  }, [remaining])
  const reset = React.useCallback(
    (nextSeconds?: number) => {
      setRunning(false)
      const val = Math.max(1, nextSeconds ?? total)
      if (nextSeconds !== undefined) setTotal(val)
      setRemaining(val)
    },
    [total],
  )

  const mins = Math.floor(remaining / 60)
  const secs = remaining % 60
  const formatted = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
  const progress = total > 0 ? Math.max(0, Math.min(1, (total - remaining) / total)) : 0

  return { remaining, total, running, progress, formatted, start, pause, toggle, reset }
}

export interface CalendarCell {
  date: Date
  day: number
  key: string
  inMonth: boolean
  isToday: boolean
  isSelected: boolean
}

function dateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}

/**
 * Pure calendar math hook generating 42-day grids and 7-day strips with month navigation.
 */
export function useCalendarGrid(initialDate?: Date) {
  const mounted = useMounted()
  const base = React.useMemo(() => initialDate ?? new Date(2026, 3, 15), [initialDate])
  const [cursor, setCursor] = React.useState<Date>(() => new Date(base.getFullYear(), base.getMonth(), 1))
  const [selected, setSelected] = React.useState<Date>(() => base)
  const [today, setToday] = React.useState<Date>(base)

  React.useEffect(() => {
    if (!initialDate) {
      const now = new Date()
      setToday(now)
      setSelected(now)
      setCursor(new Date(now.getFullYear(), now.getMonth(), 1))
    }
  }, [initialDate])

  const year = cursor.getFullYear()
  const month = cursor.getMonth()
  const firstWeekday = new Date(year, month, 1).getDay()
  const todayStr = mounted ? dateKey(today) : dateKey(base)
  const selectedStr = dateKey(selected)

  const cells: CalendarCell[] = React.useMemo(() => {
    const arr: CalendarCell[] = []
    for (let i = 0; i < 42; i++) {
      const cellDate = new Date(year, month, 1 - firstWeekday + i)
      const key = dateKey(cellDate)
      arr.push({
        date: cellDate,
        day: cellDate.getDate(),
        key,
        inMonth: cellDate.getMonth() === month,
        isToday: key === todayStr,
        isSelected: key === selectedStr,
      })
    }
    return arr
  }, [year, month, firstWeekday, todayStr, selectedStr])

  const weekStrip: CalendarCell[] = React.useMemo(() => {
    const startOfWeek = new Date(selected)
    startOfWeek.setDate(selected.getDate() - selected.getDay())
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(startOfWeek)
      d.setDate(startOfWeek.getDate() + i)
      const key = dateKey(d)
      return {
        date: d,
        day: d.getDate(),
        key,
        inMonth: d.getMonth() === month,
        isToday: key === todayStr,
        isSelected: key === selectedStr,
      }
    })
  }, [selected, month, todayStr, selectedStr])

  const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long" }).format(cursor)
  const monthShort = new Intl.DateTimeFormat("en-US", { month: "short" }).format(cursor)

  return {
    mounted,
    year,
    month,
    monthLabel,
    monthShort,
    selected,
    selectedKey: selectedStr,
    cells,
    weekStrip,
    prevMonth: () => setCursor((c) => new Date(c.getFullYear(), c.getMonth() - 1, 1)),
    nextMonth: () => setCursor((c) => new Date(c.getFullYear(), c.getMonth() + 1, 1)),
    goToday: () => {
      const now = mounted ? new Date() : base
      setToday(now)
      setSelected(now)
      setCursor(new Date(now.getFullYear(), now.getMonth(), 1))
    },
    selectDate: (d: Date) => {
      setSelected(d)
      setCursor(new Date(d.getFullYear(), d.getMonth(), 1))
    },
  }
}

/**
 * Browser download helper for exporting widget datasets cleanly as CSV or JSON.
 */
export function useExportData() {
  const [lastExported, setLastExported] = React.useState<string | null>(null)

  const exportJson = React.useCallback((filename: string, data: unknown) => {
    if (typeof window === "undefined") return
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = filename.endsWith(".json") ? filename : `${filename}.json`
    link.click()
    URL.revokeObjectURL(url)
    setLastExported(link.download)
  }, [])

  const exportCsv = React.useCallback((filename: string, rows: Record<string, string | number>[]) => {
    if (typeof window === "undefined" || rows.length === 0) return
    const headers = Object.keys(rows[0])
    const escape = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`
    const csv = [headers.join(","), ...rows.map((r) => headers.map((h) => escape(r[h] ?? "")).join(","))].join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = filename.endsWith(".csv") ? filename : `${filename}.csv`
    link.click()
    URL.revokeObjectURL(url)
    setLastExported(link.download)
  }, [])

  return { exportJson, exportCsv, lastExported }
}

export const velocityWidgetVariants = cva(
  "@container relative flex flex-col justify-between overflow-hidden rounded-[26px] border transition-all duration-200 select-none text-zinc-950 dark:text-zinc-50 tabular-nums",
  {
    variants: {
      size: {
        sm: "w-[210px] h-[210px] max-w-full shrink-0 p-4",
        md: "w-[436px] h-[210px] max-w-full shrink-0 p-4 sm:p-5",
        lg: "w-[436px] h-[436px] max-w-full shrink-0 p-5",
        wide: "w-full max-w-[888px] min-h-[436px] p-5 sm:p-6",
      },
      surface: {
        obsidian:
          "bg-white dark:bg-[#0B0B0D] border-black/[0.08] dark:border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_12px_36px_rgba(0,0,0,0.55)] hover:border-black/[0.14] dark:hover:border-white/[0.14]",
        glass:
          "bg-white/75 dark:bg-[#0B0B0D]/70 backdrop-blur-xl border-black/[0.08] dark:border-white/[0.12] shadow-lg hover:border-black/[0.16] dark:hover:border-white/[0.2]",
        elevated:
          "bg-zinc-50 dark:bg-[#111114] border-black/[0.1] dark:border-white/[0.12] shadow-[0_16px_44px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09),0_20px_50px_rgba(0,0,0,0.65)] hover:border-black/[0.18] dark:hover:border-white/[0.2]",
      },
    },
    defaultVariants: {
      size: "sm",
      surface: "obsidian",
    },
  },
)

export type VelocityWidgetSize = NonNullable<VariantProps<typeof velocityWidgetVariants>["size"]>
export type VelocityWidgetSurface = NonNullable<VariantProps<typeof velocityWidgetVariants>["surface"]>

export interface VelocityWidgetProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof velocityWidgetVariants> {}

/**
 * Core Velocity Bento Widget container supporting sm (1x1), md (2x1), lg (2x2), and wide (4x2) sizes.
 */
export const VelocityWidget = React.forwardRef<HTMLDivElement, VelocityWidgetProps>(
  ({ className, size, surface, ...props }, ref) => (
    <div ref={ref} data-size={size ?? "sm"} data-surface={surface ?? "obsidian"} className={cn(velocityWidgetVariants({ size, surface }), className)} {...props} />
  ),
)
VelocityWidget.displayName = "VelocityWidget"

export const VelocityWidgetHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center justify-between gap-2 shrink-0", className)} {...props} />
  ),
)
VelocityWidgetHeader.displayName = "VelocityWidgetHeader"

export const VelocityWidgetTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("text-xs font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 truncate", className)}
      {...props}
    />
  ),
)
VelocityWidgetTitle.displayName = "VelocityWidgetTitle"

export const VelocityWidgetContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex-1 min-h-0 flex flex-col justify-center", className)} {...props} />
  ),
)
VelocityWidgetContent.displayName = "VelocityWidgetContent"

export const VelocityWidgetFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center justify-between gap-2 shrink-0 pt-1", className)} {...props} />
  ),
)
VelocityWidgetFooter.displayName = "VelocityWidgetFooter"

export const VelocityWidgetAction = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, type = "button", ...props }, ref) => (
  <button
    ref={ref}
    type={type}
    className={cn(
      "inline-flex items-center justify-center rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-zinc-100/80 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200/80 dark:hover:bg-white/[0.12] active:scale-95 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500",
      className,
    )}
    {...props}
  />
))
VelocityWidgetAction.displayName = "VelocityWidgetAction"

export const VelocityWidgetBadge = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-black/[0.08] dark:border-white/[0.1] bg-zinc-100/90 dark:bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-zinc-600 dark:text-zinc-300",
        className,
      )}
      {...props}
    />
  ),
)
VelocityWidgetBadge.displayName = "VelocityWidgetBadge"

const LazyR3FCanvas = React.lazy(() =>
  import("@react-three/fiber").then((mod) => ({ default: mod.Canvas }))
)

export interface VelocityStudioLightsProps {
  intensity?: number
  accentColor?: string
}

/**
 * Balanced studio lighting rig for metallic, frosted-glass, and dark obsidian 3D widgets.
 */
export function VelocityStudioLights({
  intensity = 1,
  accentColor = "#34d399",
}: VelocityStudioLightsProps) {
  return (
    <>
      <ambientLight intensity={0.65 * intensity} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.35 * intensity}
        color="#ffffff"
      />
      <directionalLight
        position={[-5, -3, -4]}
        intensity={0.6 * intensity}
        color={accentColor}
      />
      <pointLight position={[0, 3, 4]} intensity={0.8 * intensity} color="#e2e8f0" />
    </>
  )
}

export interface Velocity3DCanvasProps {
  children: React.ReactNode
  cameraPosition?: [number, number, number]
  fov?: number
  frameloop?: "always" | "demand" | "never"
  className?: string
  fallbackClassName?: string
  rootMargin?: string
  ariaLabel?: string
}

function canUseWebGL(): boolean {
  if (typeof window === "undefined") return false
  try {
    const canvas = document.createElement("canvas")
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    )
  } catch {
    return false
  }
}

/**
 * Viewport-aware, SSR-safe React Three Fiber canvas boundary.
 * Only mounts the WebGL context when near/inside the viewport and cleanly
 * disposes GPU resources when scrolled away to stay under browser WebGL limits.
 */
export function Velocity3DCanvas({
  children,
  cameraPosition = [0, 0, 4.2],
  fov = 42,
  frameloop = "always",
  className,
  fallbackClassName,
  rootMargin = "160px",
  ariaLabel = "Interactive 3D scene",
}: Velocity3DCanvasProps) {
  const mounted = useMounted()
  const containerRef = React.useRef<HTMLDivElement>(null)
  const glRef = React.useRef<THREE.WebGLRenderer | null>(null)
  const [inView, setInView] = React.useState(false)
  const [webglReady, setWebglReady] = React.useState(true)

  React.useEffect(() => {
    if (!mounted) return
    setWebglReady(canUseWebGL())

    const el = containerRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const pad = 160
    if (rect.top < window.innerHeight + pad && rect.bottom > -pad) {
      setInView(true)
    }

    if (typeof IntersectionObserver === "undefined") {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting)
        }
      },
      { rootMargin, threshold: 0.01 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [mounted, rootMargin])

  React.useEffect(() => {
    if (inView) return
    const renderer = glRef.current
    if (renderer) {
      try {
        renderer.dispose()
        renderer.getContext()?.getExtension("WEBGL_lose_context")?.loseContext()
      } catch {
        // Ignore cleanup errors on already-lost contexts
      }
      glRef.current = null
    }
  }, [inView])

  React.useEffect(() => {
    return () => {
      const renderer = glRef.current
      if (renderer) {
        try {
          renderer.dispose()
          renderer.getContext()?.getExtension("WEBGL_lose_context")?.loseContext()
        } catch {
          // Ignore cleanup errors
        }
        glRef.current = null
      }
    }
  }, [])

  const fallback = (
    <div
      className={cn(
        "h-full w-full rounded-[inherit] bg-[radial-gradient(circle_at_35%_30%,rgba(16,185,129,0.22),rgba(15,23,42,0.18)_55%,transparent_80%)]",
        fallbackClassName
      )}
    />
  )

  return (
    <div
      ref={containerRef}
      aria-label={ariaLabel}
      className={cn("relative h-full w-full select-none", className)}
    >
      {mounted && inView && webglReady ? (
        <React.Suspense fallback={fallback}>
          <LazyR3FCanvas
            dpr={[1, 2]}
            frameloop={frameloop}
            camera={{ position: cameraPosition, fov }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            onCreated={({ gl }) => {
              glRef.current = gl
            }}
            style={{ width: "100%", height: "100%", display: "block" }}
          >
            {children}
          </LazyR3FCanvas>
        </React.Suspense>
      ) : (
        fallback
      )}
    </div>
  )
}

type SkyMode = "Sunny" | "Rain" | "Night Moon"

function WeatherScene({ mode }: { mode: SkyMode }) {
  const sunRef = React.useRef<THREE.Mesh>(null)
  const cloudRef = React.useRef<THREE.Group>(null)
  const dropsRef = React.useRef<THREE.Group>(null)

  useFrame(({ clock }, delta) => {
    if (sunRef.current) sunRef.current.rotation.y += delta * 0.6
    if (cloudRef.current) {
      cloudRef.current.position.x = Math.sin(clock.elapsedTime * 0.8) * 0.14
    }
    if (dropsRef.current && mode === "Rain") {
      dropsRef.current.children.forEach((child, idx) => {
        child.position.y -= delta * 1.9
        if (child.position.y < -0.95) child.position.y = 0.05 - (idx % 2) * 0.1
      })
    }
  })

  return (
    <group>
      <mesh ref={sunRef} position={mode === "Sunny" ? [0.25, 0.25, -0.2] : [0.35, 0.35, -0.35]}>
        <sphereGeometry args={[mode === "Night Moon" ? 0.38 : 0.45, 24, 24]} />
        <meshStandardMaterial
          color={mode === "Night Moon" ? "#e2e8f0" : "#fbbf24"}
          emissive={mode === "Night Moon" ? "#64748b" : "#f59e0b"}
          emissiveIntensity={mode === "Rain" ? 0.15 : 0.75}
          roughness={0.3}
        />
      </mesh>
      <group ref={cloudRef} position={[-0.1, -0.05, 0.2]}>
        <mesh position={[-0.3, -0.05, 0]}>
          <sphereGeometry args={[0.3, 18, 18]} />
          <meshStandardMaterial color={mode === "Rain" ? "#64748b" : "#f1f5f9"} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[0.38, 18, 18]} />
          <meshStandardMaterial color={mode === "Rain" ? "#94a3b8" : "#ffffff"} roughness={0.6} />
        </mesh>
        <mesh position={[0.32, -0.04, 0]}>
          <sphereGeometry args={[0.28, 18, 18]} />
          <meshStandardMaterial color={mode === "Rain" ? "#64748b" : "#f1f5f9"} roughness={0.6} />
        </mesh>
      </group>
      {mode === "Rain" && (
        <group ref={dropsRef}>
          {[-0.35, -0.1, 0.15, 0.38].map((x, idx) => (
            <mesh key={idx} position={[x, -0.35 - idx * 0.12, 0.25]}>
              <cylinderGeometry args={[0.02, 0.02, 0.16, 6]} />
              <meshBasicMaterial color="#38bdf8" />
            </mesh>
          ))}
        </group>
      )}
    </group>
  )
}

const TEMP_BY_MODE: Record<SkyMode, string> = {
  Sunny: "24°C",
  Rain: "19°C",
  "Night Moon": "15°C",
}

export interface ThreeDWeatherSunCloudProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function ThreeDWeatherSunCloud({
  surface = "obsidian",
  className,
}: ThreeDWeatherSunCloudProps) {
  const [mode, setMode] = React.useState<SkyMode>("Sunny")
  const modes: SkyMode[] = ["Sunny", "Rain", "Night Moon"]

  return (
    <VelocityWidget
      size="sm"
      surface={surface}
      className={cn("p-3.5 justify-between overflow-hidden", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-base font-semibold tabular-nums text-neutral-900 dark:text-white">
          {TEMP_BY_MODE[mode]}
        </span>
        <div className="flex items-center gap-1">
          {modes.map((m) => (
            <button
              key={m}
              type="button"
              aria-label={m}
              onClick={() => setMode(m)}
              className={cn(
                "p-1 rounded-md transition-colors",
                mode === m
                  ? "bg-amber-500/20 text-amber-400"
                  : "text-neutral-400 hover:text-white"
              )}
            >
              {m === "Sunny" ? (
                <Sun className="size-3" />
              ) : m === "Rain" ? (
                <CloudRain className="size-3" />
              ) : (
                <Moon className="size-3" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <Velocity3DCanvas cameraPosition={[0, 0, 2.75]} fov={40} ariaLabel="3D Weather Sun Cloud">
          <VelocityStudioLights accentColor="#f59e0b" />
          <WeatherScene mode={mode} />
        </Velocity3DCanvas>
      </div>

      <div className="text-[10px] text-neutral-400 flex justify-between">
        <span>Nagpur</span>
        <span>{mode}</span>
      </div>
    </VelocityWidget>
  )
}

