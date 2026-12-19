"use client"

import * as React from "react"

type ValueOptions<T> = {
  value?: T
  defaultValue: T
  onValueChange?: (value: T) => void
}

function useValue<T>({ value, defaultValue, onValueChange }: ValueOptions<T>) {
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value === undefined ? internal : value
  const update = (next: T) => {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }
  return [current, update] as const
}

function classes(...values: (string | undefined | false)[]) {
  return values.filter(Boolean).join(" ")
}

export interface NumberFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "min" | "max" | "step"> {
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  onValueChange?: (value: number) => void
}

export function NumberField({ value, defaultValue = 0, min, max, step = 1, onValueChange, disabled, className, ...props }: NumberFieldProps) {
  const [number, update] = useValue({ value, defaultValue, onValueChange })
  const [draft, setDraft] = React.useState<string | null>(null)
  const clamp = (n: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n))
  const increment = (direction: number) => {
    const next = clamp(Number((number + direction * Math.abs(step || 1)).toPrecision(12)))
    setDraft(null)
    update(next)
  }
  return <div className={classes("inline-flex items-center rounded-lg border border-border bg-background text-foreground", className)}>
    <button type="button" aria-label="Decrease value" disabled={disabled || number <= (min ?? -Infinity)} onClick={() => increment(-1)} className="px-3 py-2 disabled:opacity-40">−</button>
    <input {...props} type="number" min={min} max={max} step={step} disabled={disabled} value={draft ?? number}
      className="w-20 bg-transparent text-center tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring"
      onChange={e => {
        const text = e.currentTarget.value
        setDraft(text)
        if (text !== "" && Number.isFinite(Number(text))) update(clamp(Number(text)))
      }}
      onBlur={e => { setDraft(null); props.onBlur?.(e) }} />
    <button type="button" aria-label="Increase value" disabled={disabled || number >= (max ?? Infinity)} onClick={() => increment(1)} className="px-3 py-2 disabled:opacity-40">+</button>
  </div>
}

export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "type"> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onClear?: () => void
}

export function SearchField({ value, defaultValue = "", onValueChange, onClear, disabled, className, ...props }: SearchFieldProps) {
  const [text, update] = useValue({ value, defaultValue, onValueChange })
  const input = React.useRef<HTMLInputElement>(null)
  return <div className={classes("inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 text-foreground focus-within:ring-2 focus-within:ring-ring", className)}>
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>
    <input {...props} ref={input} type="search" disabled={disabled} value={text} onChange={e => update(e.currentTarget.value)} className="min-w-0 bg-transparent py-2 outline-none [&::-webkit-search-cancel-button]:hidden" />
    {text && <button type="button" disabled={disabled} aria-label="Clear search" onClick={() => { update(""); onClear?.(); input.current?.focus() }} className="rounded px-1 focus-visible:ring-2 focus-visible:ring-ring">×</button>}
  </div>
}

export interface ColorPickerProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "type"> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

export function ColorPicker({ value, defaultValue = "#147858", onValueChange, className, ...props }: ColorPickerProps) {
  const [color, update] = useValue({ value, defaultValue, onValueChange })
  const id = React.useId()
  return <label htmlFor={props.id ?? id} className={classes("inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-foreground", className)}>
    <input {...props} id={props.id ?? id} type="color" value={color} onChange={e => update(e.currentTarget.value)} className="size-7 cursor-pointer rounded border-0 bg-transparent p-0" />
    <span className="font-mono text-sm uppercase">{color}</span>
  </label>
}

export interface MeterProps extends Omit<React.MeterHTMLAttributes<HTMLMeterElement>, "value" | "min" | "max"> {
  min?: number
  max?: number
  value: number
}

export function Meter({ value, min = 0, max = 100, className, ...props }: MeterProps) {
  const fraction = max > min ? Math.max(0, Math.min(1, (value - min) / (max - min))) : 0
  return <span className={classes("inline-flex items-center gap-3 text-sm text-foreground", className)}>
    <meter {...props} min={min} max={max} value={value} className="sr-only" />
    <span aria-hidden="true" className="h-2 w-32 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-primary" style={{ width: fraction * 100 + "%" }} /></span>
    <span aria-hidden="true" className="tabular-nums">{Math.round(fraction * 100)}%</span>
  </span>
}

export interface CloseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function CloseButton({ className, "aria-label": label = "Close", ...props }: CloseButtonProps) {
  return <button type="button" {...props} aria-label={label} className={classes("inline-grid size-8 place-items-center rounded-full text-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40", className)}>
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>
  </button>
}

export interface NumberValueProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number
  duration?: number
  format?: Intl.NumberFormatOptions
  locale?: string
}

export function NumberValue({ value, duration = 500, format, locale, className, ...props }: NumberValueProps) {
  const [display, setDisplay] = React.useState(value)
  const previous = React.useRef(value)
  React.useEffect(() => {
    const start = previous.current
    if (typeof window === "undefined" || duration <= 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      previous.current = value
      setDisplay(value)
      return
    }
    let frame = 0
    let began: number | undefined
    const tick = (time: number) => {
      began ??= time
      const progress = Math.min(1, (time - began) / duration)
      const next = start + (value - start) * (1 - Math.pow(1 - progress, 3))
      previous.current = next
      setDisplay(next)
      if (progress < 1) frame = window.requestAnimationFrame(tick)
    }
    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [value, duration])
  const formatter = React.useMemo(() => new Intl.NumberFormat(locale, format), [locale, format])
  return <span {...props} className={classes("tabular-nums", className)} aria-label={props["aria-label"] ?? formatter.format(value)}>{formatter.format(display)}</span>
}
