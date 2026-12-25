"use client"

import * as React from "react"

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
