"use client"
import * as React from "react"

export interface BubbleMenuItem { id: string; label: string; href?: string; icon?: React.ReactNode; onSelect?: () => void }
export interface BubbleMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> { items: BubbleMenuItem[]; label?: string; radius?: number; onSelect?: (item: BubbleMenuItem) => void }

/** Accessible circular action menu with staggered expanding bubbles. */
export function BubbleMenu({ items, label = "Open actions", radius = 112, onSelect, className = "", ...props }: BubbleMenuProps) {
  const [open, setOpen] = React.useState(false)
  const root = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); root.current?.querySelector<HTMLButtonElement>("button")?.focus() } }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])
  const size = Math.max(64, Math.min(176, radius))
  return <div {...props} ref={root} data-velocity-bubble-menu="" className={`relative inline-grid place-items-center ${className}`}>
    <style>{`@media(prefers-reduced-motion:reduce){[data-velocity-bubble-menu] *{transition:none!important}}`}</style>
    <button type="button" aria-label={label} aria-expanded={open} onClick={() => setOpen(value => !value)} className="relative z-10 grid size-12 place-items-center rounded-full bg-orange-500 text-xl font-medium text-white shadow-lg shadow-orange-500/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2">{open ? "×" : "+"}</button>
    {items.map((item, index) => {
      const angle = -90 + index * (360 / Math.max(1, items.length))
      const x = Math.cos(angle * Math.PI / 180) * size
      const y = Math.sin(angle * Math.PI / 180) * size
      const content = <>{item.icon ?? <span aria-hidden="true">{item.label.slice(0, 1).toUpperCase()}</span>}<span className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded bg-neutral-950 px-2 py-1 text-[11px] text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100 dark:bg-neutral-100 dark:text-neutral-900">{item.label}</span></>
      const shared = { className: "group absolute z-[1] grid size-10 place-items-center rounded-full border border-border bg-background text-sm font-semibold text-foreground shadow-md transition-[opacity,transform,background-color] duration-300 hover:bg-orange-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500", style: { opacity: open ? 1 : 0, pointerEvents: open ? "auto" as const : "none" as const, transform: open ? `translate(${x}px,${y}px) scale(1)` : "translate(0,0) scale(.35)", transitionDelay: open ? `${index * 45}ms` : `${(items.length - index) * 25}ms` }, "aria-label": item.label, tabIndex: open ? 0 : -1 }
      return item.href ? <a key={item.id} {...shared} href={item.href} onClick={() => { onSelect?.(item); item.onSelect?.(); setOpen(false) }}>{content}</a> : <button key={item.id} {...shared} type="button" onClick={() => { onSelect?.(item); item.onSelect?.(); setOpen(false) }}>{content}</button>
    })}
  </div>
}
