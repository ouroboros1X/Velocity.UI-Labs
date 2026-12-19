"use client"
import * as React from "react"

export interface NumberTickerProps {
  value: number
  duration?: number
  prefix?: string
  suffix?: string
  locale?: string
  className?: string
}

/** Rolls each changed digit independently. Durations are in milliseconds. */
export function NumberTicker({ value, duration = 600, prefix, suffix, locale, className }: NumberTickerProps) {
  const formatted = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value)
  const previous = React.useRef(formatted)
  React.useEffect(() => { previous.current = formatted }, [formatted])
  return <span className={className} aria-label={`${prefix ?? ""}${formatted}${suffix ?? ""}`}>
    <span aria-hidden="true">{prefix}{Array.from(formatted).map((char, index) => {
      const old = previous.current[previous.current.length - formatted.length + index]
      const digit = /\d/.test(char)
      return digit ? <span key={formatted.length-index} className="inline-block h-[1em] overflow-hidden align-bottom tabular-nums">
        <span key={char} className={old !== char ? "inline-block motion-safe:animate-[vui-digit-in_var(--vui-roll)_ease-out]" : "inline-block"}
          style={{ "--vui-roll": Math.max(0, duration)+"ms" } as React.CSSProperties}>{char}</span>
      </span> : <span key={formatted.length-index}>{char}</span>
    })}{suffix}</span>
  </span>
}

export interface ActionBarItem {
  id: string
  label: string
  icon: React.ReactNode
  disabled?: boolean
  onClick?: () => void
}
export interface ExpandableActionBarProps {
  items: ActionBarItem[]
  label?: string
  onAction?: (item: ActionBarItem) => void
  className?: string
}

/** A keyboard-accessible toolbar whose labels expand on hover or focus. */
export function ExpandableActionBar({ items, label = "Actions", onAction, className }: ExpandableActionBarProps) {
  const [hover, setHover] = React.useState(false)
  const [focus, setFocus] = React.useState(false)
  const buttons = React.useRef<(HTMLButtonElement | null)[]>([])
  const [active, setActive] = React.useState(() => Math.max(0, items.findIndex(item => !item.disabled)))
  return <div role="toolbar" aria-label={label} className={["inline-flex gap-1 rounded-xl border border-border bg-background p-1 text-foreground",className].filter(Boolean).join(" ")}
    onPointerEnter={e => { if (e.pointerType === "mouse") setHover(true) }} onPointerLeave={() => setHover(false)}
    onFocus={() => setFocus(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false) }}
    onKeyDown={e => {
      if (!["ArrowLeft","ArrowRight","Home","End"].includes(e.key)) return
      e.preventDefault()
      const enabled = items.map((item,i) => item.disabled ? -1 : i).filter(i => i >= 0)
      if (!enabled.length) return
      const at = enabled.indexOf(active)
      const next = e.key === "Home" ? enabled[0] : e.key === "End" ? enabled[enabled.length-1] :
        enabled[(at + (e.key === "ArrowRight" ? 1 : -1) + enabled.length) % enabled.length]
      setActive(next); buttons.current[next]?.focus()
    }}>
    {items.map((item,i) => <button key={item.id} ref={el => { buttons.current[i] = el }}
      type="button" disabled={item.disabled} aria-label={item.label} tabIndex={i === active ? 0 : -1}
      onFocus={() => setActive(i)} onClick={() => { item.onClick?.(); onAction?.(item) }}
      className="inline-flex items-center gap-2 rounded-lg px-3 py-2 focus-visible:ring-2 focus-visible:ring-ring hover:bg-muted disabled:opacity-40">
      <span aria-hidden="true">{item.icon}</span>
      <span className={hover || focus ? "block" : "hidden"}>{item.label}</span>
    </button>)}
  </div>
}
