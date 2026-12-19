"use client"

import * as React from "react"

export interface AccordionGalleryItem {
  id: string
  image: string
  title: string
  description: string
}

export interface AccordionGalleryProps extends React.HTMLAttributes<HTMLElement> {
  items: AccordionGalleryItem[]
  defaultItem?: string
}

/** Expands image panels on hover, keyboard focus, or tap. */
export function AccordionGallery({ items, defaultItem, className, ...props }: AccordionGalleryProps) {
  const [selected, setSelected] = React.useState(defaultItem)
  const [hovered, setHovered] = React.useState<string>()
  const [focused, setFocused] = React.useState<string>()
  const panelPrefix = React.useId()
  const active = [hovered, focused, selected].find(id => items.some(item => item.id === id)) ?? items[0]?.id

  if (items.length === 0) return null

  return (
    <section {...props} className={["flex flex-col gap-2 md:flex-row", className].filter(Boolean).join(" ")}>
      {items.map((item, index) => {
        const expanded = active === item.id
        const panel = `${panelPrefix}-${index}`
        return (
          <article
            key={item.id}
            onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(item.id) }}
            onPointerLeave={() => setHovered(undefined)}
            className={`relative isolate flex min-w-0 items-end overflow-hidden rounded-xl bg-neutral-900 text-white transition-[flex-grow,min-height] duration-500 motion-reduce:transition-none md:min-h-72 md:basis-0 ${expanded ? "min-h-52 grow-[4]" : "min-h-14 grow"}`}
          >
            <img src={item.image} alt="" className={`pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-700 motion-reduce:transition-none ${expanded ? "scale-100" : "scale-125"}`} />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10" />
            <div className="w-full p-3">
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panel}
                  onFocus={() => { setHovered(undefined); setFocused(item.id) }}
                  onBlur={() => setFocused(undefined)}
                  onClick={() => setSelected(item.id)}
                  className="w-full rounded text-left text-sm font-semibold after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [overflow-wrap:anywhere]"
                >
                  {item.title}
                </button>
              </h3>
              <p id={panel} hidden={!expanded} className="mt-1 text-sm text-white/85">{item.description}</p>
            </div>
          </article>
        )
      })}
    </section>
  )
}
