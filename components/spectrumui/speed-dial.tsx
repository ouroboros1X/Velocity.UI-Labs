"use client"

import * as React from "react"
import { Plus } from "lucide-react"

export interface SpeedDialAction {
  id: string
  label: string
  icon: React.ReactNode
  onSelect?: () => void
}

export interface SpeedDialProps extends React.HTMLAttributes<HTMLDivElement> {
  actions: SpeedDialAction[]
  direction?: "up" | "down" | "left" | "right"
  triggerLabel?: string
  defaultOpen?: boolean
}

/** Expandable floating action button menu with directional stack, labeled tooltips and keyboard Escape dismissal. */
export function SpeedDial({
  actions,
  direction = "up",
  triggerLabel = "Quick actions",
  defaultOpen = false,
  className,
  ...props
}: SpeedDialProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const host = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    const onOutside = (e: MouseEvent) => {
      if (host.current && !host.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("mousedown", onOutside)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("mousedown", onOutside)
    }
  }, [])

  const stackDirection =
    direction === "down"
      ? "flex-col top-full mt-2.5 left-1/2 -translate-x-1/2"
      : direction === "left"
        ? "flex-row-reverse right-full mr-2.5 top-1/2 -translate-y-1/2"
        : direction === "right"
          ? "flex-row left-full ml-2.5 top-1/2 -translate-y-1/2"
          : "flex-col-reverse bottom-full mb-2.5 left-1/2 -translate-x-1/2"

  return (
    <div
      ref={host}
      className={["relative inline-flex items-center justify-center", className].filter(Boolean).join(" ")}
      {...props}
    >
      {open ? (
        <div role="menu" aria-label={triggerLabel} className={`absolute z-20 flex gap-2 ${stackDirection}`}>
          {actions.map((action, idx) => (
            <button
              key={action.id}
              type="button"
              role="menuitem"
              title={action.label}
              aria-label={action.label}
              onClick={() => {
                action.onSelect?.()
                setOpen(false)
              }}
              style={{ transitionDelay: `${idx * 30}ms` }}
              className="group relative flex size-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-md transition hover:scale-105 hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              {action.icon}
              <span className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-md bg-neutral-900 px-2 py-0.5 text-[11px] font-medium text-white opacity-0 shadow transition group-hover:opacity-100 dark:bg-neutral-100 dark:text-neutral-900">
                {action.label}
              </span>
            </button>
          ))}
        </div>
      ) : null}

      <button
        type="button"
        aria-expanded={open}
        aria-label={triggerLabel}
        onClick={() => setOpen((o) => !o)}
        className="flex size-12 items-center justify-center rounded-full bg-neutral-900 text-white shadow-lg transition hover:scale-105 dark:bg-neutral-100 dark:text-neutral-900"
      >
        <Plus className={`size-5 transition-transform duration-200 ${open ? "rotate-45" : ""}`} />
      </button>
    </div>
  )
}
