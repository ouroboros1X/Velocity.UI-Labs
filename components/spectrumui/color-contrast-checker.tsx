"use client"

import * as React from "react"

export interface ColorContrastCheckerProps extends React.HTMLAttributes<HTMLDivElement> {}

function luminance(hex: string): number {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex)
  if (!m) return 0
  const n = parseInt(m[1], 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Live WCAG AA/AAA foreground-vs-background luminance contrast ratio calculator. */
export function ColorContrastChecker({ className, ...props }: ColorContrastCheckerProps) {
  const [fg, setFg] = React.useState("#f8fafc")
  const [bg, setBg] = React.useState("#0f172a")

  const l1 = luminance(fg)
  const l2 = luminance(bg)
  const ratio = ((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2)
  const num = Number(ratio)

  return (
    <div
      className={[
        "mx-auto w-full max-w-sm space-y-3 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="rounded-xl p-4 text-center" style={{ backgroundColor: bg, color: fg }}>
        <p className="text-sm font-bold">Sample Heading Contrast</p>
        <p className="mt-0.5 text-xs opacity-90">Ratio {ratio}:1</p>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <label className="flex items-center gap-2 rounded-xl border border-neutral-200 px-2.5 py-1.5 dark:border-neutral-800">
          <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="size-5 bg-transparent" />
          <span className="font-mono">{fg}</span>
        </label>
        <label className="flex items-center gap-2 rounded-xl border border-neutral-200 px-2.5 py-1.5 dark:border-neutral-800">
          <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="size-5 bg-transparent" />
          <span className="font-mono">{bg}</span>
        </label>
      </div>

      <div className="flex justify-between text-[11px] font-semibold">
        <span className={num >= 4.5 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-500"}>
          WCAG AA: {num >= 4.5 ? "PASS" : "FAIL"}
        </span>
        <span className={num >= 7 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-500"}>
          WCAG AAA: {num >= 7 ? "PASS" : "FAIL"}
        </span>
      </div>
    </div>
  )
}
