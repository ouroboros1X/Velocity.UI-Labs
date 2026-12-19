"use client"

import * as React from "react"

export interface ElasticReelItem {
  id: string
  title: string
  caption: string
  gradient: string
}

export interface ElasticReelProps extends React.HTMLAttributes<HTMLDivElement> {
  items: ElasticReelItem[]
}

/** Accordion-style horizontal reel where compact slices smoothly expand into full feature cards on hover or focus. */
export function ElasticReel({ items, className, ...props }: ElasticReelProps) {
  const [active, setActive] = React.useState(0)

  return (
    <div
      className={["flex h-60 w-full gap-2 overflow-hidden", className].filter(Boolean).join(" ")}
      {...props}
    >
      {items.map((item, idx) => {
        const isOpen = idx === active
        return (
          <button
            key={item.id}
            type="button"
            onMouseEnter={() => setActive(idx)}
            onFocus={() => setActive(idx)}
            onClick={() => setActive(idx)}
            className="relative flex flex-col justify-end overflow-hidden rounded-2xl border border-white/15 p-4 text-left text-white transition-all duration-300 ease-out"
            style={{
              flex: isOpen ? 3.5 : 1,
              background: item.gradient,
            }}
          >
            <div className="transition-opacity duration-200" style={{ opacity: isOpen ? 1 : 0.7 }}>
              <p className="truncate text-sm font-bold">{item.title}</p>
              {isOpen ? (
                <p className="mt-1 line-clamp-2 text-xs text-white/85">{item.caption}</p>
              ) : null}
            </div>
          </button>
        )
      })}
    </div>
  )
}
