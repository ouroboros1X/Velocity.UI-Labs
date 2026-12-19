"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

export interface TestimonialDeckItem {
  id: string
  quote: string
  name: string
  role: string
  initials: string
  accent?: string
}

export interface TestimonialDeckProps extends React.HTMLAttributes<HTMLDivElement> {
  items: TestimonialDeckItem[]
  autoPlayMs?: number
}

/** Stacked testimonial deck pairing fanned portrait cards with animated quote transitions and prev/next controls. */
export function TestimonialDeck({
  items,
  autoPlayMs = 5000,
  className,
  ...props
}: TestimonialDeckProps) {
  const [active, setActive] = React.useState(0)

  const prev = () => setActive((i) => (i - 1 + items.length) % items.length)
  const next = () => setActive((i) => (i + 1) % items.length)

  React.useEffect(() => {
    if (autoPlayMs <= 0 || items.length < 2) return
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % items.length)
    }, autoPlayMs)
    return () => window.clearInterval(timer)
  }, [autoPlayMs, items.length])

  const current = items[active] ?? items[0]

  return (
    <div
      className={[
        "mx-auto grid w-full max-w-xl grid-cols-1 items-center gap-6 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950 sm:grid-cols-[160px_1fr]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="relative mx-auto h-36 w-36">
        {items.map((item, idx) => {
          const offset = (idx - active + items.length) % items.length
          const isFront = offset === 0
          return (
            <div
              key={item.id}
              className="absolute inset-0 flex items-center justify-center rounded-2xl border border-white/20 text-2xl font-bold text-white shadow-lg transition-all duration-300"
              style={{
                background: item.accent || "linear-gradient(135deg, #0ea5e9, #8b5cf6)",
                zIndex: items.length - offset,
                transform: `rotate(${isFront ? 0 : (idx % 2 === 0 ? 1 : -1) * (offset * 5)}deg) scale(${1 - offset * 0.06}) translateY(${offset * 4}px)`,
                opacity: offset > 2 ? 0 : 1 - offset * 0.18,
              }}
            >
              {item.initials}
            </div>
          )
        })}
      </div>

      <div className="flex flex-col justify-between space-y-4">
        <div>
          <p className="text-sm leading-relaxed text-neutral-800 dark:text-neutral-200">
            &ldquo;{current.quote}&rdquo;
          </p>
          <p className="mt-3 text-xs font-semibold text-neutral-900 dark:text-neutral-100">{current.name}</p>
          <p className="text-[11px] text-neutral-500">{current.role}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={prev}
            className="flex size-8 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            <ArrowLeft className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={next}
            className="flex size-8 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            <ArrowRight className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
