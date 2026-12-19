"use client"

import * as React from "react"
import { Star } from "lucide-react"

export interface RatingPrecisionStarsProps {
  defaultValue?: number
  max?: number
  onChange?: (value: number) => void
  className?: string
}

export function RatingPrecisionStars({
  defaultValue = 3.5,
  max = 5,
  onChange,
  className = "",
}: RatingPrecisionStarsProps) {
  const [value, setValue] = React.useState(defaultValue)
  const [hover, setHover] = React.useState<number | null>(null)
  const display = hover ?? value

  return (
    <div className={`inline-flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2.5 shadow-sm ${className}`}>
      <div className="flex items-center gap-1" onMouseLeave={() => setHover(null)}>
        {Array.from({ length: max }, (_, i) => {
          const full = i + 1
          const half = i + 0.5
          const fill = display >= full ? 100 : display >= half ? 50 : 0
          return (
            <div key={i} className="relative w-6 h-6 cursor-pointer">
              <Star className="w-6 h-6 text-zinc-300 dark:text-zinc-700" />
              <div className="absolute inset-0 overflow-hidden" style={{ width: `${fill}%` }}>
                <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
              </div>
              <button
                type="button"
                aria-label={`Rate ${half} stars`}
                onMouseEnter={() => setHover(half)}
                onClick={() => {
                  setValue(half)
                  onChange?.(half)
                }}
                className="absolute inset-y-0 left-0 w-1/2"
              />
              <button
                type="button"
                aria-label={`Rate ${full} stars`}
                onMouseEnter={() => setHover(full)}
                onClick={() => {
                  setValue(full)
                  onChange?.(full)
                }}
                className="absolute inset-y-0 right-0 w-1/2"
              />
            </div>
          )
        })}
      </div>
      <span className="font-mono text-xs font-semibold text-zinc-700 dark:text-zinc-300 tabular-nums">
        {display.toFixed(1)} / {max}
      </span>
    </div>
  )
}
