"use client"

import * as React from "react"

export function OtpPinStepper({ length = 6 }: { length?: number }) {
  const [digits, setDigits] = React.useState<string[]>(Array(length).fill(""))
  const refs = React.useRef<Array<HTMLInputElement | null>>([])

  const update = (idx: number, val: string) => {
    const char = val.replace(/\D/g, "").slice(-1)
    setDigits((prev) => prev.map((d, i) => (i === idx ? char : d)))
    if (char && idx < length - 1) refs.current[idx + 1]?.focus()
  }

  const filled = digits.every(Boolean)

  return (
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-center text-zinc-950 dark:text-zinc-50">
      <div className="text-xs font-semibold">Enter Verification Code</div>
      <div className="flex justify-center gap-1.5">
        {digits.map((d, idx) => (
          <input
            key={idx}
            ref={(el) => { refs.current[idx] = el }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={d}
            aria-label={`Digit ${idx + 1}`}
            onChange={(e) => update(idx, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !d && idx > 0) refs.current[idx - 1]?.focus()
            }}
            className="h-9 w-9 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-center font-mono text-sm font-bold outline-none focus:ring-2 focus:ring-emerald-500"
          />
        ))}
      </div>
      <div className="text-[11px] text-zinc-500">{filled ? "Code ready to verify" : "6-digit security code"}</div>
    </div>
  )
}
