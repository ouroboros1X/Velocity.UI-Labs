"use client"

import { useId, useState, type PointerEvent, type ReactNode } from "react"
import { AlertCircle, Check, ChevronRight, Circle, Clock, LoaderCircle, X } from "lucide-react"
import { Button } from "../src/button.js"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../src/accordion.js"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "../src/dialog.js"
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "../src/drawer.js"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../src/dropdown-menu.js"
import { cn } from "../src/utils.js"

export function DisclosureAccordion({ items, variant = "line", indicator = "chevron", defaultOpen }:
  { items: { id: string; title: string; content: ReactNode; disabled?: boolean }[]; variant?: "line" | "card" | "filled" | "ghost"; indicator?: "chevron" | "plus"; defaultOpen?: string }) {
  return <Accordion type="single" collapsible defaultValue={defaultOpen} className="w-full space-y-1">
    {items.map(item => <AccordionItem value={item.id} disabled={item.disabled} key={item.id}
      className={cn(variant === "card" && "rounded-lg border px-3 last:border-b", variant === "filled" && "rounded-lg border-0 bg-muted px-3", variant === "ghost" && "border-0")}>
      <AccordionTrigger className={indicator === "plus" ? "[&>svg]:hidden after:content-['+'] data-[state=open]:after:content-['−']" : undefined}>{item.title}</AccordionTrigger>
      <AccordionContent>{item.content}</AccordionContent>
    </AccordionItem>)}
  </Accordion>
}

type Status = "pending" | "failed" | "success" | "in-progress" | "in-review" | "submitted" | "expired"
const statuses = {
  pending: [Clock, "Pending"], failed: [AlertCircle, "Failed"], success: [Check, "Success"], "in-progress": [LoaderCircle, "In progress"],
  "in-review": [Circle, "In review"], submitted: [Check, "Submitted"], expired: [Clock, "Expired"],
} as const

export function StatusBadge({ status, label }: { status: Status; label?: string }) {
  const [Icon, fallback] = statuses[status]
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
    status === "success" && "border-green-600/30 text-green-700 dark:text-green-300",
    status === "failed" && "border-red-600/30 text-red-700 dark:text-red-300",
    status === "pending" && "border-amber-600/30 text-amber-800 dark:text-amber-300")}>
    <Icon aria-hidden="true" className={cn("size-3.5", status === "in-progress" && "motion-safe:animate-spin")} />{label ?? fallback}
  </span>
}

export function LoadingSpinner({ size = "medium", show = true, label = "Loading", children }:
  { size?: "small" | "medium" | "large"; show?: boolean; label?: string; children?: ReactNode }) {
  return show ? <span className="inline-flex items-center gap-2" role="status" aria-label={label}>
    <LoaderCircle aria-hidden="true" className={cn("motion-safe:animate-spin", { small: "size-4", medium: "size-6", large: "size-9" }[size])} />{children}
  </span> : null
}

export function AnimatedAlert({ title, children, tone = "info", onDismiss }:
  { title: string; children?: ReactNode; tone?: "info" | "success" | "warning" | "error"; onDismiss?: () => void }) {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null
  const Icon = tone === "success" ? Check : AlertCircle
  return <div role={tone === "error" ? "alert" : "status"} className="relative flex gap-3 rounded-lg border bg-background p-4 text-foreground motion-safe:animate-[vui-reveal_220ms_ease-out]">
    <Icon aria-hidden="true" className={cn("size-5 shrink-0", tone === "error" && "text-destructive", tone === "success" && "text-green-600", tone === "warning" && "text-amber-600")} />
    <div className="grow"><strong>{title}</strong><div className="text-sm text-muted-foreground">{children}</div></div>
    {onDismiss && <Button size="icon-xs" variant="ghost" aria-label="Dismiss alert" onClick={() => { setDismissed(true); onDismiss() }}><X /></Button>}
  </div>
}

export function ActionButton({ appearance = "primary", busy = false, busyLabel = "Working", icon, children, disabled, className, ...props }:
  React.ComponentProps<"button"> & { appearance?: "primary" | "secondary" | "outline" | "ghost" | "destructive" | "link" | "gradient"; busy?: boolean; busyLabel?: string; icon?: ReactNode }) {
  return <Button {...props} type={props.type ?? "button"} variant={appearance === "gradient" || appearance === "primary" ? "default" : appearance}
    disabled={disabled || busy} aria-busy={busy || undefined}
    className={cn(appearance === "gradient" && "bg-linear-to-r from-slate-900 to-slate-600 text-white", className)}>
    {busy ? <><LoaderCircle className="motion-safe:animate-spin" />{busyLabel}</> : <>{icon}{children}</>}
  </Button>
}

export function AnimatedDrawerPanel({ title, description, trigger = "Open panel", children, side = "bottom" }:
  { title: string; description: string; trigger?: ReactNode; children: ReactNode; side?: "bottom" | "top" | "left" | "right" }) {
  return <Drawer direction={side}>
    <DrawerTrigger asChild><Button variant="outline">{trigger}</Button></DrawerTrigger>
    <DrawerContent className="bg-background text-foreground motion-reduce:transition-none">
      <div className="mx-auto grid max-h-[80dvh] w-full max-w-lg gap-3 overflow-auto p-6">
        <DrawerTitle>{title}</DrawerTitle><DrawerDescription>{description}</DrawerDescription>{children}
      </div>
    </DrawerContent>
  </Drawer>
}

export function ProfileMenu({ name, detail, avatar, actions }: {
  name: string; detail?: string; avatar?: string; actions: { id: string; label: string; onSelect: () => void; disabled?: boolean }[]
}) {
  return <DropdownMenu>
    <DropdownMenuTrigger asChild><Button variant="outline" aria-label={`Open profile for ${name}`}>
      {avatar ? <img src={avatar} alt="" className="size-6 rounded-full object-cover" /> : <span className="grid size-6 place-items-center rounded-full bg-muted" aria-hidden="true">{name.trim().slice(0, 1)}</span>}
      {name}
    </Button></DropdownMenuTrigger>
    <DropdownMenuContent align="start" className="min-w-44">
      {detail && <p className="px-2 py-1 text-xs text-muted-foreground">{detail}</p>}
      {actions.map(action => <DropdownMenuItem key={action.id} disabled={action.disabled} onSelect={action.onSelect}>{action.label}</DropdownMenuItem>)}
    </DropdownMenuContent>
  </DropdownMenu>
}

export function ImageLightbox({ images, title = "Image gallery" }:
  { images: { src: string; alt: string; width: number; height: number }[]; title?: string }) {
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  if (images.length === 0) return null
  const current = Math.min(index, images.length - 1)
  const image = images[current]
  const select = (next: number) => { setIndex(next); setZoom(false) }
  return <Dialog onOpenChange={open => { if (!open) setZoom(false) }}>
    <div className="flex flex-wrap gap-2">{images.map((item, index) => <DialogTrigger key={item.src + index} asChild>
      <button type="button" className="overflow-hidden rounded-lg border focus-visible:ring-2 focus-visible:ring-ring" onClick={() => select(index)} aria-label={`Open ${item.alt}`}>
        <img {...item} className="aspect-square size-24 object-cover" />
      </button>
    </DialogTrigger>)}</div>
    <DialogContent className="max-w-[calc(100%-2rem)] bg-background text-foreground sm:max-w-2xl"
      onKeyDown={event => {
        if (event.key === "ArrowLeft" && current > 0) select(current - 1)
        if (event.key === "ArrowRight" && current < images.length - 1) select(current + 1)
      }}>
      <DialogTitle>{title}</DialogTitle><DialogDescription>{image.alt} · {current + 1} of {images.length}</DialogDescription>
      <div className="max-h-[55dvh] overflow-auto rounded-md bg-muted">
        <img {...image} className={zoom ? "h-auto w-[175%] max-w-none" : "mx-auto max-h-[55dvh] w-full object-contain"} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => setZoom(!zoom)} aria-pressed={zoom}>{zoom ? "Zoom out" : "Zoom in"}</Button>
        <Button variant="outline" disabled={current === 0} onClick={() => select(current - 1)}>Previous image</Button>
        <Button variant="outline" disabled={current === images.length - 1} onClick={() => select(current + 1)}>Next image</Button>
      </div>
    </DialogContent>
  </Dialog>
}

export function CyclingCardDeck({ cards, label = "Card deck", onCardChange }: {
  cards: { id: string; title: string; detail?: string; artwork?: ReactNode }[]; label?: string; onCardChange?: (id: string) => void
}) {
  const [step, setStep] = useState(0)
  if (!cards.length) return null
  const active = step % cards.length
  return <button type="button" aria-label={label} disabled={cards.length === 1} onClick={() => {
    const next = (active + 1) % cards.length
    setStep(next)
    onCardChange?.(cards[next].id)
  }} className="relative block min-h-44 w-full max-w-80 cursor-pointer rounded-xl text-left focus-visible:ring-2 focus-visible:ring-ring">
    {cards.slice(0, 3).map((_, offset) => {
      const card = cards[(active + offset) % cards.length]
      return <span key={card.id} aria-hidden={offset > 0} style={{ inset: `${offset * 7}px ${offset * 5}px ${(2 - offset) * 9}px`, zIndex: 3 - offset }}
        className="absolute grid content-center gap-2 overflow-hidden rounded-xl border bg-background p-4 text-foreground shadow-sm motion-safe:transition-all">
        {card.artwork}<strong>{card.title}</strong><span className="text-sm text-muted-foreground">{card.detail}</span>
      </span>
    })}
    <span role="status" className="sr-only">{cards[active].title}</span>
  </button>
}

export function AnimatedLineChart({ values, label, color = "currentColor" }:
  { values: number[]; label: string; color?: string }) {
  const id = useId()
  const series = values.filter(Number.isFinite)
  const min = Math.min(...series), span = Math.max(...series) - min || 1
  const points = series.map((value, index) => [12 + index * 296 / Math.max(1, series.length - 1), 86 - (value - min) * 67 / span])
  const line = points.map((point, index) => `${index ? "L" : "M"}${point.join(" ")}`).join(" ")
  return <figure className="w-full max-w-sm rounded-xl border bg-background p-4 text-foreground">
    <figcaption className="mb-2 font-medium">{label}</figcaption>
    {points.length ? <svg role="img" aria-label={`${label}: ${series.join(", ")}`} viewBox="0 0 320 104" className="w-full">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor={color} stopOpacity=".24" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <path d={`${line} L ${points.at(-1)![0]} 98 L 12 98 Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2.5" pathLength="1" className="motion-safe:animate-[vui-chart-draw_650ms_ease-out]" />
      {points.map(([x, y], index) => <circle key={index} cx={x} cy={y} r="3" fill={color}><title>{series[index]}</title></circle>)}
    </svg> : <p className="text-sm text-muted-foreground">No data</p>}
  </figure>
}

export function EventBadge3D({ event, name, role, number, onFlip }: {
  event: string; name: string; role?: string; number?: string; onFlip?: (back: boolean) => void
}) {
  const [back, setBack] = useState(false)
  const [angle, setAngle] = useState<[number, number]>([0, 0])
  const id = useId()
  function tilt(e: PointerEvent<HTMLButtonElement>) {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    setAngle([(0.5 - (e.clientY - rect.top) / rect.height) * 22, ((e.clientX - rect.left) / rect.width - 0.5) * 24])
  }
  return <button type="button" aria-label="Flip event badge" aria-pressed={back} aria-describedby={id} onPointerMove={tilt}
    onPointerLeave={() => setAngle([0, 0])} onClick={() => { setBack(!back); onFlip?.(!back) }}
    className="grid w-52 cursor-pointer place-items-center rounded-xl p-2 focus-visible:ring-2 focus-visible:ring-ring [perspective:720px]">
    <span aria-hidden="true" className="relative block aspect-[3/4] w-full motion-safe:transition-transform [transform-style:preserve-3d]"
      style={{ transform: `rotateX(${angle[0]}deg) rotateY(${angle[1] + (back ? 180 : 0)}deg)` }}>
      <span className="absolute inset-0 flex flex-col justify-between rounded-xl border bg-background p-4 text-left shadow-md [backface-visibility:hidden]">
        <span className="text-xs uppercase tracking-wider">{event}</span><span><strong className="block text-lg">{name}</strong>{role}</span>
      </span>
      <span className="absolute inset-0 grid place-content-center rounded-xl border bg-muted p-4 [backface-visibility:hidden] [transform:rotateY(180deg)]">{number ?? event}</span>
    </span>
    <span id={id} className="sr-only">{back ? number ?? event : [event, name, role].filter(Boolean).join(", ")}</span>
  </button>
}

export function FeatureCard({ title, description, media, children, action, variant = "default" }:
  { title: string; description?: string; media?: ReactNode; children?: ReactNode; action?: ReactNode; variant?: "default" | "muted" | "outline" }) {
  return <article className={cn("grid min-w-0 gap-3 rounded-xl border p-4 text-foreground", variant === "muted" ? "bg-muted" : variant === "outline" ? "bg-transparent" : "bg-background")}>
    {media && <div className="overflow-hidden rounded-lg">{media}</div>}
    <header><h3 className="font-semibold">{title}</h3>{description && <p className="text-sm text-muted-foreground">{description}</p>}</header>
    {children}
    {action && <footer className="mt-1">{action}</footer>}
  </article>
}

export function CardCollection({ cards }: { cards: (React.ComponentProps<typeof FeatureCard> & { id: string })[] }) {
  return <div className="grid w-full gap-3 sm:grid-cols-2 xl:grid-cols-3">
    {cards.map(({ id, ...card }) => <FeatureCard key={id} {...card} />)}
  </div>
}

export function CardActionLink({ href, children }: { href: string; children: ReactNode }) {
  return <Button variant="outline" asChild><a href={href}>{children}<ChevronRight aria-hidden="true" /></a></Button>
}
