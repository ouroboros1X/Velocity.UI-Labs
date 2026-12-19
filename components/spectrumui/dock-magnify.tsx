"use client"

import * as React from "react"

export interface DockMagnifyItem {
  id: string
  label: string
  icon: React.ReactNode
  onSelect?: () => void
}

export interface DockMagnifyProps extends React.HTMLAttributes<HTMLDivElement> {
  items: DockMagnifyItem[]
  baseSize?: number
  maxScale?: number
}

/** Mac-style spring-magnified icon dock scaling items smoothly by pointer proximity with active indicator dots. */
export function DockMagnify({
  items,
  baseSize = 42,
  maxScale = 1.55,
  className,
  ...props
}: DockMagnifyProps) {
  const [mouseX, setMouseX] = React.useState<number | null>(null)
  const [activeId, setActiveId] = React.useState<string>(items[0]?.id ?? "")
  const itemRefs = React.useRef<(HTMLButtonElement | null)[]>([])

  return (
    <div
      onMouseMove={(e) => setMouseX(e.clientX)}
      onMouseLeave={() => setMouseX(null)}
      className={[
        "inline-flex items-end gap-2.5 rounded-2xl border border-neutral-200 bg-white/85 px-3.5 py-2.5 shadow-lg backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/85",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {items.map((item, idx) => {
        let scale = 1
        if (mouseX !== null && itemRefs.current[idx]) {
          const rect = itemRefs.current[idx]!.getBoundingClientRect()
          const center = rect.left + rect.width / 2
          const dist = Math.abs(mouseX - center)
          const falloff = Math.max(0, 1 - dist / 110)
          scale = 1 + (maxScale - 1) * falloff * falloff
        }
        const size = Math.round(baseSize * scale)
        const isActive = item.id === activeId

        return (
          <div key={item.id} className="group relative flex flex-col items-center">
            <span className="pointer-events-none absolute -top-8 whitespace-nowrap rounded-md bg-neutral-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100 dark:bg-neutral-100 dark:text-neutral-900">
              {item.label}
            </span>
            <button
              ref={(el) => {
                itemRefs.current[idx] = el
              }}
              type="button"
              aria-label={item.label}
              onClick={() => {
                setActiveId(item.id)
                item.onSelect?.()
              }}
              style={{ width: size, height: size }}
              className="flex items-center justify-center rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-800 transition-[width,height] duration-100 ease-out hover:bg-white dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
            >
              {item.icon}
            </button>
            <span
              className={`mt-1 size-1 rounded-full transition-opacity ${
                isActive ? "bg-sky-500 opacity-100" : "opacity-0"
              }`}
            />
          </div>
        )
      })}
    </div>
  )
}
