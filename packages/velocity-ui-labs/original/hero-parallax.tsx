"use client"

import * as React from "react"

export interface HeroParallaxItem {
  id: string
  title: string
  category?: string
  accent?: string
}

export interface HeroParallaxProps extends React.HTMLAttributes<HTMLDivElement> {
  heading?: string
  subheading?: string
  items: HeroParallaxItem[]
}

/** Counter-scrolling multi-row tilted showcase responding smoothly to pointer horizontal scrub. */
export function HeroParallax({
  heading = "Ship Interfaces Faster",
  subheading = "Counter-sliding multi-row showcase",
  items,
  className,
  ...props
}: HeroParallaxProps) {
  const [shift, setShift] = React.useState(0)
  const topRow = items.slice(0, Math.ceil(items.length / 2))
  const bottomRow = items.slice(Math.ceil(items.length / 2))

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5
        setShift(nx * 64)
      }}
      onPointerLeave={() => setShift(0)}
      className={[
        "relative overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="mb-5">
        <h3 className="text-lg font-bold tracking-tight text-neutral-900 dark:text-neutral-100">{heading}</h3>
        <p className="text-xs text-neutral-500">{subheading}</p>
      </div>

      <div className="space-y-3" style={{ transform: "perspective(900px) rotateX(8deg)" }}>
        <div
          className="flex gap-3 transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${shift}px)` }}
        >
          {topRow.map((item) => (
            <div
              key={item.id}
              className="min-w-44 flex-1 rounded-xl border border-neutral-200 bg-white p-3.5 shadow-xs dark:border-neutral-800 dark:bg-neutral-900"
            >
              <span
                className="mb-2 inline-block size-2 rounded-full"
                style={{ backgroundColor: item.accent || "#38bdf8" }}
              />
              <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{item.title}</p>
              {item.category ? <p className="text-[11px] text-neutral-500">{item.category}</p> : null}
            </div>
          ))}
        </div>

        <div
          className="flex gap-3 transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${-shift}px)` }}
        >
          {bottomRow.map((item) => (
            <div
              key={item.id}
              className="min-w-44 flex-1 rounded-xl border border-neutral-200 bg-white p-3.5 shadow-xs dark:border-neutral-800 dark:bg-neutral-900"
            >
              <span
                className="mb-2 inline-block size-2 rounded-full"
                style={{ backgroundColor: item.accent || "#a855f7" }}
              />
              <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{item.title}</p>
              {item.category ? <p className="text-[11px] text-neutral-500">{item.category}</p> : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
