"use client"
import * as React from "react"

export interface CardNavLink { label: string; href: string }
export interface CardNavGroup { id: string; title: string; description?: string; links: CardNavLink[] }
export interface CardNavProps extends React.HTMLAttributes<HTMLElement> { groups: CardNavGroup[]; brand?: React.ReactNode; label?: string }

/** Compact navigation bar that springs open into grouped link cards. */
export function CardNav({ groups, brand, label = "Main navigation", className = "", ...props }: CardNavProps) {
  const [open, setOpen] = React.useState(false)
  const root = React.useRef<HTMLElement>(null)
  React.useEffect(() => {
    const keydown = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); root.current?.querySelector<HTMLButtonElement>("button")?.focus() } }
    window.addEventListener("keydown", keydown)
    return () => window.removeEventListener("keydown", keydown)
  }, [])
  return <nav {...props} ref={root} aria-label={label} data-velocity-card-nav="" className={`relative z-20 w-full ${className}`}>
    <style>{`@media(prefers-reduced-motion:reduce){[data-velocity-card-nav] *{transition:none!important;transform:none!important}}`}</style>
    <div className="flex min-h-14 items-center justify-between gap-4 rounded-xl border border-border bg-background px-4 shadow-sm">
      <div className="min-w-0 font-semibold text-foreground">{brand ?? "Velocity"}</div>
      <button type="button" aria-expanded={open} aria-controls="velocity-card-nav-panel" onClick={() => setOpen(value => !value)} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"><span>{open ? "Close" : "Explore"}</span><span aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`}>⌄</span></button>
    </div>
    <div id="velocity-card-nav-panel" hidden={!open} className="absolute left-0 right-0 top-[calc(100%+.5rem)] grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group,index) => <section key={group.id} aria-label={group.title} className="rounded-xl border border-border bg-background p-4 shadow-xl transition duration-300" style={{ opacity: open ? 1 : 0, transform: open ? "translateY(0) scale(1)" : "translateY(-10px) scale(.98)", transitionDelay: `${index * 55}ms` }}>
        <h2 className="text-sm font-semibold text-foreground">{group.title}</h2>
        {group.description && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{group.description}</p>}
        <ul className="mt-3 space-y-1.5">{group.links.map(link => <li key={`${group.id}-${link.href}`}><a href={link.href} className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500">{link.label}<span className="sr-only">, {group.title}</span></a></li>)}</ul>
      </section>)}
    </div>
  </nav>
}
