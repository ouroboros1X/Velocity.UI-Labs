"use client"

import * as React from "react"
import { Check, Trash2 } from "lucide-react"

export function PressHoldConfirm({ label = "Hold to Revoke Key" }: { label?: string }) {
  const [progress, setProgress] = React.useState(0)
  const [confirmed, setConfirmed] = React.useState(false)
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null)

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setProgress((p) => (p >= 100 ? 100 : 0))
  }

  const start = () => {
    if (confirmed) {
      setConfirmed(false)
      setProgress(0)
      return
    }
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setProgress((p) => {
        if (p + 5 >= 100) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          setConfirmed(true)
          return 100
        }
        return p + 5
      })
    }, 35)
  }

  React.useEffect(() => () => stop(), [])

  return (
    <button
      type="button"
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onKeyDown={(e) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault()
          setConfirmed((c) => !c)
          setProgress(confirmed ? 0 : 100)
        }
      }}
      className="relative overflow-hidden rounded-xl border border-rose-500/30 bg-rose-500/10 px-5 py-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400 select-none transition active:scale-[0.98]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 bg-rose-500/25 transition-all duration-75"
        style={{ width: `${progress}%` }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {confirmed ? <Check className="h-3.5 w-3.5" /> : <Trash2 className="h-3.5 w-3.5" />}
        {confirmed ? "Revoked (Click to Reset)" : label}
      </span>
    </button>
  )
}
