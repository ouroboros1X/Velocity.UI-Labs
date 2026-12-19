"use client"

import * as React from "react"

export interface ChromaGridItem {
  id: string
  title: string
  image: string
  alt: string
  caption?: string
  href?: string
}

export interface ChromaGridProps {
  items: ChromaGridItem[]
  radius?: number
  className?: string
}

/** Reveal the original image around the pointer or focused card. */
export function ChromaGrid({ items, radius = 110, className = "" }: ChromaGridProps) {
  return <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
    {items.map(item => <ChromaTile key={item.id} item={item} radius={radius} />)}
  </div>
}

function ChromaTile({ item, radius }: { item: ChromaGridItem; radius: number }) {
  const [point, setPoint] = React.useState<{ x: number; y: number } | null>(null)
  const [coarse, setCoarse] = React.useState(false)
  React.useEffect(() => {
    const media = matchMedia("(hover: none)")
    const update = () => setCoarse(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])
  const mask = point ? `radial-gradient(circle ${Math.max(24, radius)}px at ${point.x}px ${point.y}px, black 55%, transparent 100%)` : undefined
  const imageStyle: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }
  const content = <>
    <div className="relative aspect-[4/3] overflow-hidden bg-zinc-200 dark:bg-zinc-800">
      <img src={item.image} alt={item.alt} style={{ ...imageStyle, filter: coarse ? "none" : "grayscale(1)" }} />
      {point && <img src={item.image} alt="" aria-hidden="true" style={{ ...imageStyle, maskImage: mask, WebkitMaskImage: mask }} />}
    </div>
    <div className="px-3 py-2">
      <div className="font-semibold text-zinc-900 dark:text-zinc-100">{item.title}</div>
      {item.caption && <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.caption}</p>}
    </div>
  </>
  const shared = {
    className: "overflow-hidden rounded-xl border border-zinc-300 bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:border-zinc-700 dark:bg-zinc-950",
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch") return
      const r = e.currentTarget.getBoundingClientRect()
      setPoint({ x: e.clientX - r.left, y: e.clientY - r.top })
    },
    onPointerLeave: () => setPoint(null),
    onFocus: (e: React.FocusEvent<HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect()
      setPoint({ x: r.width / 2, y: r.width * 0.375 })
    },
    onBlur: () => setPoint(null),
  }
  // The image and overlay share the same coordinate origin as the card.
  return item.href ? <a href={item.href} {...shared}>{content}</a> :
    <div tabIndex={0} {...shared}>{content}</div>
}
