"use client"

import * as React from "react"

export type ConstellationLayout = "constellation" | "helix" | "ring"

export interface ConstellationCardItem {
  id: string
  title: string
  tag: string
  gradient: string
}

export interface ConstellationGalleryProps extends React.HTMLAttributes<HTMLDivElement> {
  items: ConstellationCardItem[]
  layout?: ConstellationLayout
}

/** Spatial gallery arranger flowing cards smoothly between constellation, spiral helix and orbital ring geometries. */
export function ConstellationGallery({
  items,
  layout = "constellation",
  className,
  ...props
}: ConstellationGalleryProps) {
  const [selected, setSelected] = React.useState(0)

  return (
    <div
      className={[
        "relative mx-auto flex h-72 w-full max-w-xl items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 p-6 dark:border-neutral-800",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {items.map((item, idx) => {
        const angle = (idx / items.length) * Math.PI * 2 + selected * 0.6
        let tx = 0
        let ty = 0
        let rot = 0
        let scale = 1

        if (layout === "ring") {
          tx = Math.cos(angle) * 145
          ty = Math.sin(angle) * 62
          rot = Math.cos(angle) * 8
          scale = idx === selected ? 1.12 : 0.88 + Math.sin(angle) * 0.1
        } else if (layout === "helix") {
          const offset = idx - (items.length - 1) / 2
          tx = offset * 56
          ty = Math.sin(offset * 1.1 + selected) * 44
          rot = offset * 6
          scale = idx === selected ? 1.14 : 0.92
        } else {
          // constellation scatter
          const r = 45 + (idx % 3) * 46
          tx = Math.cos(angle * 1.2) * r * 1.45
          ty = Math.sin(angle * 1.4) * r * 0.65
          rot = (idx % 2 === 0 ? 1 : -1) * 6
          scale = idx === selected ? 1.14 : 0.9
        }

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(idx)}
            className="absolute flex h-28 w-24 flex-col justify-between rounded-xl border border-white/20 p-2.5 text-left text-white shadow-xl transition-all duration-500 hover:border-white/50"
            style={{
              background: item.gradient,
              zIndex: idx === selected ? 20 : 10 - Math.abs(idx - selected),
              transform: `translate(${Math.round(tx)}px, ${Math.round(ty)}px) rotate(${Math.round(rot)}deg) scale(${scale.toFixed(2)})`,
            }}
          >
            <span className="rounded bg-black/30 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider">
              {item.tag}
            </span>
            <span className="text-xs font-semibold leading-tight">{item.title}</span>
          </button>
        )
      })}
    </div>
  )
}
