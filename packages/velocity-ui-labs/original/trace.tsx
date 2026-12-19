"use client"
import * as React from "react"

export function Trace({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={["space-y-1 text-foreground",className].filter(Boolean).join(" ")} />
}
export function TraceLine({ status = "pending", className, ...props }: React.ComponentProps<"div"> & { status?: "running" | "error" | "pending" }) {
  return <div {...props} data-status={status} className={["flex items-start gap-3",className].filter(Boolean).join(" ")} />
}
export function TraceIcon({ className, ...props }: React.ComponentProps<"span">) {
  return <span aria-hidden="true" {...props} className={["mt-1 inline-grid size-5 shrink-0 place-items-center rounded-full border border-border text-xs",className].filter(Boolean).join(" ")} />
}
export function TraceTitle({ className, ...props }: React.ComponentProps<"span">) {
  return <span {...props} className={["font-medium text-sm",className].filter(Boolean).join(" ")} />
}
export function TraceDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div {...props} className={["text-sm text-muted-foreground",className].filter(Boolean).join(" ")} />
}
type Disclosure = { open: boolean; toggle: () => void; id: string }
const Context = React.createContext<Disclosure | null>(null)
export function TraceCollapsible({ open, defaultOpen = false, onOpenChange, children, ...props }: Omit<React.ComponentProps<"div">,"onChange"> & { open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }) {
  const [local, setLocal] = React.useState(defaultOpen)
  const id = React.useId(), current = open ?? local
  const toggle = () => { if (open === undefined) setLocal(!current); onOpenChange?.(!current) }
  return <Context.Provider value={{ open: current, toggle, id }}><div {...props}>{children}</div></Context.Provider>
}
export function TraceCollapsibleTrigger({ onClick, ...props }: React.ComponentProps<"button">) {
  const context = React.useContext(Context)
  if (!context) throw Error("TraceCollapsibleTrigger requires TraceCollapsible")
  return <button type="button" {...props} aria-expanded={context.open} aria-controls={context.id}
    onClick={e => { onClick?.(e); if (!e.defaultPrevented) context.toggle() }} />
}
export function TraceCollapsibleContent(props: React.ComponentProps<"div">) {
  const context = React.useContext(Context)
  if (!context) throw Error("TraceCollapsibleContent requires TraceCollapsible")
  return <div {...props} id={context.id} hidden={!context.open} />
}
