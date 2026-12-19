"use client"

import * as React from "react"
import { Star } from "lucide-react"

export interface RatingBreakdownCardProps extends React.HTMLAttributes<HTMLDivElement> {}

const DISTRIBUTION = [
  { stars: 5, pct: 76, count: 412 },
  { stars: 4, pct: 16, count: 87 },
  { stars: 3, pct: 5, count: 27 },
  { stars: 2, pct: 2, count: 11 },
  { stars: 1, pct: 1, count: 5 },
]

/** Filterable 5-star to 1-star rating histogram displaying average score and count distribution. */
export function RatingBreakdownCard({ className, ...props }: RatingBreakdownCardProps) {
  const [selectedStar, setSelectedStar] = React.useState<number | null>(null)

  return (
    <div
      className={[
        "mx-auto w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-baseline justify-between pb-3">
        <div className="flex items-center gap-1.5">
          <span className="text-2xl font-bold">4.8</span>
          <Star className="size-4 fill-amber-400 text-amber-400" />
        </div>
        <span className="text-xs text-neutral-500">542 verified reviews</span>
      </div>

      <div className="space-y-1.5">
        {DISTRIBUTION.map((row) => {
          const active = selectedStar === row.stars
          return (
            <button
              key={row.stars}
              type="button"
              onClick={() => setSelectedStar(active ? null : row.stars)}
              className={`flex w-full items-center gap-2 rounded-lg px-1.5 py-1 text-xs transition ${
                active ? "bg-amber-500/10" : "hover:bg-neutral-50 dark:hover:bg-neutral-900"
              }`}
            >
              <span className="w-6 font-mono font-semibold">{row.stars}★</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-900">
                <div className="h-full rounded-full bg-amber-400" style={{ width: `${row.pct}%` }} />
              </div>
              <span className="w-9 text-right font-mono text-[11px] text-neutral-500">{row.count}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
