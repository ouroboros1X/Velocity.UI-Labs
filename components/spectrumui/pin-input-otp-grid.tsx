"use client"

import * as React from "react"
import { Eye, EyeOff, RotateCcw } from "lucide-react"

export interface PinInputOtpGridProps {
  length?: number
  masked?: boolean
  onComplete?: (value: string) => void
  className?: string
}

export function PinInputOtpGrid({
  length = 6,
  masked: initialMasked = false,
  onComplete,
  className = "",
}: PinInputOtpGridProps) {
  const [digits, setDigits] = React.useState<string[]>(() => Array(length).fill(""))
  const [masked, setMasked] = React.useState(initialMasked)
  const inputsRef = React.useRef<Array<HTMLInputElement | null>>([])

  const updateAt = (idx: number, raw: string) => {
    const clean = raw.replace(/[^a-zA-Z0-9]/g, "").slice(-1)
    const next = [...digits]
    next[idx] = clean
    setDigits(next)
    if (clean && idx < length - 1) inputsRef.current[idx + 1]?.focus()
    if (next.every(Boolean)) onComplete?.(next.join(""))
  }

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus()
    } else if (e.key === "ArrowLeft" && idx > 0) {
      inputsRef.current[idx - 1]?.focus()
    } else if (e.key === "ArrowRight" && idx < length - 1) {
      inputsRef.current[idx + 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/[^a-zA-Z0-9]/g, "").slice(0, length)
    if (!pasted) return
    e.preventDefault()
    const next = Array(length).fill("")
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i]
    setDigits(next)
    inputsRef.current[Math.min(pasted.length, length - 1)]?.focus()
    if (next.every(Boolean)) onComplete?.(next.join(""))
  }

  const filled = digits.filter(Boolean).length

  return (
    <div className={`w-full max-w-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
          Verification code ({filled}/{length})
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMasked((m) => !m)}
            aria-label={masked ? "Show code" : "Mask code"}
            className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            {masked ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setDigits(Array(length).fill(""))
              inputsRef.current[0]?.focus()
            }}
            aria-label="Clear code"
            className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-6 gap-2" role="group" aria-label="One-time passcode">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              inputsRef.current[i] = el
            }}
            type={masked ? "password" : "text"}
            inputMode="numeric"
            maxLength={1}
            value={d}
            aria-label={`Digit ${i + 1}`}
            onChange={(e) => updateAt(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            className="h-11 w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-center font-mono text-base font-semibold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
          />
        ))}
      </div>
      <p className="mt-2.5 text-[11px] text-zinc-500 dark:text-zinc-400">
        {filled === length ? `Ready to verify: ${digits.join("")}` : "Type or paste a 6-digit security code."}
      </p>
    </div>
  )
}
