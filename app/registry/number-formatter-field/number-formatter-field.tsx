"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"

export interface NumberFormatterFieldProps {
  label?: string
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  prefix?: string
  suffix?: string
  onValueChange?: (value: number) => void
}

export function NumberFormatterField({
  label = "Monthly Compute Budget",
  defaultValue = 1250,
  min = 0,
  max = 50000,
  step = 50,
  prefix = "$",
  suffix = " USD",
  onValueChange,
}: NumberFormatterFieldProps) {
  const [value, setValue] = React.useState(defaultValue)
  const [focused, setFocused] = React.useState(false)
  const [draft, setDraft] = React.useState(String(defaultValue))

  const clamp = (n: number) => Math.min(max, Math.max(min, n))

  const commit = (next: number) => {
    const clamped = clamp(Number.isFinite(next) ? next : min)
    setValue(clamped)
    setDraft(String(clamped))
    onValueChange?.(clamped)
  }

  const formatted = `${prefix}${value.toLocaleString("en-US")}${suffix}`

  return (
    <div className="w-full max-w-sm rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50 shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">{label}</label>
        <span className="font-mono text-[11px] text-zinc-500">raw: {value}</span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Decrease value"
          onClick={() => commit(value - step)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <input
          type="text"
          inputMode="numeric"
          aria-label={label}
          value={focused ? draft : formatted}
          onFocus={() => {
            setFocused(true)
            setDraft(String(value))
          }}
          onChange={(e) => setDraft(e.target.value.replace(/[^0-9.-]/g, ""))}
          onBlur={() => {
            setFocused(false)
            commit(Number(draft))
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp") {
              e.preventDefault()
              commit(value + step)
            } else if (e.key === "ArrowDown") {
              e.preventDefault()
              commit(value - step)
            } else if (e.key === "Enter") {
              ;(e.target as HTMLInputElement).blur()
            }
          }}
          className="h-9 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 text-center font-mono text-sm outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600"
        />
        <button
          type="button"
          aria-label="Increase value"
          onClick={() => commit(value + step)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
