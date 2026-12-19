"use client"
import * as React from "react"
import { Calendar } from "../src/calendar.js"
import { Popover, PopoverContent, PopoverTrigger } from "../src/popover.js"
import { Button } from "../src/button.js"

const field = "rounded-lg border border-border bg-background px-3 py-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
const join = (...v: (string | undefined | false)[]) => v.filter(Boolean).join(" ")

function useControllable<T>(value: T | undefined, initial: T, onChange?: (v: T) => void) {
  const [local, setLocal] = React.useState(initial)
  return [value === undefined ? local : value, (next: T) => {
    if (value === undefined) setLocal(next)
    onChange?.(next)
  }] as const
}

export interface ChoiceOption { value: string; label: string; disabled?: boolean }
export interface AutocompleteProps {
  options: ChoiceOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  label: string
  disabled?: boolean
  className?: string
}
export function Autocomplete({ options, value, defaultValue = "", onValueChange, placeholder, label, disabled, className }: AutocompleteProps) {
  const id = React.useId()
  const [text, setText] = useControllable(value, defaultValue, onValueChange)
  return <><input aria-label={label} list={id} value={text} disabled={disabled} placeholder={placeholder} onChange={e => setText(e.target.value)} className={join(field,className)} />
    <datalist id={id}>{options.filter(o => !o.disabled).map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</datalist></>
}

export interface CheckboxGroupProps {
  options: ChoiceOption[]
  label: string
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  disabled?: boolean
  className?: string
}
export function CheckboxGroup({ options, label, value, defaultValue = [], onValueChange, disabled, className }: CheckboxGroupProps) {
  const [selected, setSelected] = useControllable(value, defaultValue, onValueChange)
  return <fieldset disabled={disabled} className={join("space-y-2",className)}><legend className="mb-2 text-sm font-medium">{label}</legend>
    {options.map(o => <label key={o.value} className="flex items-center gap-2 text-sm"><input type="checkbox" disabled={o.disabled} checked={selected.includes(o.value)}
      onChange={e => setSelected(e.target.checked ? [...selected,o.value] : selected.filter(v => v !== o.value))} />{o.label}</label>)}
  </fieldset>
}

export interface RadioButtonGroupProps {
  options: ChoiceOption[]
  label: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  className?: string
}
export function RadioButtonGroup({ options, label, value, defaultValue = "", onValueChange, disabled, className }: RadioButtonGroupProps) {
  const id = React.useId()
  const [selected, setSelected] = useControllable(value, defaultValue, onValueChange)
  return <fieldset disabled={disabled} className={className}><legend className="mb-2 text-sm font-medium">{label}</legend>
    <div className="flex flex-wrap gap-2">{options.map(o => <label key={o.value} className="relative cursor-pointer">
      <input className="peer sr-only" type="radio" name={id} value={o.value} checked={selected === o.value} disabled={o.disabled} onChange={() => setSelected(o.value)} />
      <span className="block rounded-lg border border-border px-3 py-2 text-sm peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:opacity-40">{o.label}</span>
    </label>)}</div>
  </fieldset>
}

export interface DateFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange"> {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}
export function DateField({ value, defaultValue = "", onValueChange, className, ...props }: DateFieldProps) {
  const [date, setDate] = useControllable(value, defaultValue, onValueChange)
  return <input {...props} type="date" value={date} onChange={e => setDate(e.target.value)} className={join(field,className)} />
}

export interface DatePickerProps {
  value?: Date
  defaultValue?: Date
  onValueChange?: (date: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}
export function DatePicker({ value, defaultValue, onValueChange, placeholder = "Choose a date", disabled, className }: DatePickerProps) {
  const [date, setDate] = useControllable<Date | undefined>(value, defaultValue, onValueChange)
  const [open, setOpen] = React.useState(false)
  return <Popover open={open} onOpenChange={setOpen}><PopoverTrigger asChild><Button variant="outline" disabled={disabled} className={className}>
    {date ? date.toLocaleDateString() : placeholder}</Button></PopoverTrigger>
    <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={date} onSelect={d => { setDate(d); setOpen(false) }} /></PopoverContent>
  </Popover>
}

export interface DateRangeValue { start: string; end: string }
export interface DateRangePickerProps {
  value?: DateRangeValue
  defaultValue?: DateRangeValue
  onValueChange?: (value: DateRangeValue) => void
  disabled?: boolean
  className?: string
}
export function DateRangePicker({ value, defaultValue = { start: "", end: "" }, onValueChange, disabled, className }: DateRangePickerProps) {
  const [range, setRange] = useControllable(value, defaultValue, onValueChange)
  return <fieldset disabled={disabled} className={join("flex flex-wrap gap-3",className)}>
    <legend className="mb-2 text-sm font-medium">Date range</legend>
    <label className="grid gap-1 text-sm">Start<input type="date" className={field} value={range.start} max={range.end || undefined} onChange={e => setRange({ ...range, start: e.target.value })} /></label>
    <label className="grid gap-1 text-sm">End<input type="date" className={field} value={range.end} min={range.start || undefined} onChange={e => setRange({ ...range, end: e.target.value })} /></label>
  </fieldset>
}

export interface ProgressCircleProps {
  value: number
  max?: number
  label: string
  size?: number
  className?: string
}
export function ProgressCircle({ value, max = 100, label, size = 40, className }: ProgressCircleProps) {
  const fraction = max > 0 ? Math.min(1,Math.max(0,value / max)) : 0
  return <span role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={fraction * max}
    className={join("inline-grid place-items-center text-foreground",className)} style={{width:size,height:size}}>
    <svg aria-hidden="true" viewBox="0 0 40 40" className="col-start-1 row-start-1 size-full -rotate-90">
      <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="4" />
      <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" pathLength="100" strokeDasharray={`${fraction*100} 100`} />
    </svg><span aria-hidden="true" className="col-start-1 row-start-1 text-[10px] tabular-nums">{Math.round(fraction*100)}%</span>
  </span>
}

export interface ChipProps extends React.ComponentProps<"span"> { onRemove?: () => void; removeLabel?: string }
export function Chip({ onRemove, removeLabel = "Remove", className, children, ...props }: ChipProps) {
  return <span {...props} className={join("inline-flex items-center gap-1 rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium text-foreground",className)}>
    {children}{onRemove && <button type="button" aria-label={removeLabel} onClick={onRemove} className="rounded-full px-1 focus-visible:ring-2 focus-visible:ring-ring">×</button>}
  </span>
}
export interface TrendChipProps extends ChipProps { value: number; suffix?: string }
export function TrendChip({ value, suffix = "%", children, ...props }: TrendChipProps) {
  return <Chip {...props}><span aria-label={value > 0 ? "Increasing" : value < 0 ? "Decreasing" : "Unchanged"}>{value > 0 ? "↗" : value < 0 ? "↘" : "→"} {Math.abs(value)}{suffix}</span>{children}</Chip>
}

export interface ScrollShadowProps extends React.ComponentProps<"div"> { axis?: "vertical" | "horizontal" }
export function ScrollShadow({ axis = "vertical", className, onScroll, ...props }: ScrollShadowProps) {
  const [edges, setEdges] = React.useState({ start: false, end: false })
  const ref = React.useRef<HTMLDivElement>(null)
  const update = React.useCallback(() => {
    const el = ref.current
    if (!el) return
    const pos = axis === "vertical" ? el.scrollTop : el.scrollLeft
    const total = axis === "vertical" ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth
    setEdges({ start: pos > 1, end: pos < total - 1 })
  }, [axis])
  React.useEffect(() => {
    update()
    const observer = new ResizeObserver(update)
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [update])
  return <div className="relative min-h-0 min-w-0">
    <div {...props} ref={ref} onScroll={e => { update(); onScroll?.(e) }} className={join(axis === "vertical" ? "overflow-y-auto" : "overflow-x-auto",className)} />
    {edges.start && <span aria-hidden="true" className={join("pointer-events-none absolute inset-0",axis === "vertical" ? "bottom-auto h-4 bg-gradient-to-b" : "right-auto w-4 bg-gradient-to-r","from-black/15 to-transparent")} />}
    {edges.end && <span aria-hidden="true" className={join("pointer-events-none absolute inset-0",axis === "vertical" ? "top-auto h-4 bg-gradient-to-t" : "left-auto w-4 bg-gradient-to-l","from-black/15 to-transparent")} />}
  </div>
}

export interface DataGridColumn<T> {
  id: string
  header: string
  cell: (row: T) => React.ReactNode
  sortValue?: (row: T) => string | number
}
export interface DataGridProps<T> {
  rows: T[]
  columns: DataGridColumn<T>[]
  getRowId: (row: T) => string
  label: string
  selectedIds?: string[]
  defaultSelectedIds?: string[]
  onSelectionChange?: (ids: string[]) => void
  selectable?: boolean
  emptyMessage?: string
  className?: string
}
export function DataGrid<T>({ rows, columns, getRowId, label, selectedIds, defaultSelectedIds = [], onSelectionChange,
  selectable = false, emptyMessage = "No results", className }: DataGridProps<T>) {
  const [selected, setSelected] = useControllable(selectedIds, defaultSelectedIds, onSelectionChange)
  const [sort, setSort] = React.useState<{ id: string; direction: "ascending" | "descending" } | null>(null)
  const sortColumn = columns.find(c => c.id === sort?.id)
  const ordered = React.useMemo(() => {
    if (!sort || !sortColumn?.sortValue) return rows
    const value = sortColumn.sortValue
    return [...rows].sort((a,b) => {
      const x = value(a), y = value(b)
      const comparison = typeof x === "number" && typeof y === "number" ? x-y : String(x).localeCompare(String(y))
      return sort.direction === "ascending" ? comparison : -comparison
    })
  }, [rows, sort, sortColumn])
  const ids = rows.map(getRowId)
  const all = ids.length > 0 && ids.every(id => selected.includes(id))
  const some = ids.some(id => selected.includes(id))
  const checkbox = React.useRef<HTMLInputElement>(null)
  React.useEffect(() => { if (checkbox.current) checkbox.current.indeterminate = some && !all }, [some, all])
  return <div className={join("overflow-x-auto rounded-lg border border-border", className)}>
    <table aria-label={label} className="w-full border-collapse text-left text-sm text-foreground">
      <thead className="bg-muted"><tr>
        {selectable && <th className="px-3 py-2"><input ref={checkbox} type="checkbox" aria-label="Select all rows" checked={all} disabled={!ids.length}
          onChange={() => setSelected(all ? selected.filter(id => !ids.includes(id)) : [...new Set([...selected,...ids])])} /></th>}
        {columns.map(c => <th key={c.id} scope="col" aria-sort={sort?.id === c.id ? sort.direction : undefined} className="px-3 py-2 font-medium">
          {c.sortValue ? <button type="button" className="rounded focus-visible:ring-2 focus-visible:ring-ring" onClick={() => setSort(old =>
            ({id:c.id,direction:old?.id === c.id && old.direction === "ascending" ? "descending" : "ascending"}))}>{c.header} {sort?.id === c.id ? sort.direction === "ascending" ? "↑" : "↓" : "↕"}</button> : c.header}
        </th>)}
      </tr></thead>
      <tbody>{ordered.length ? ordered.map(row => {
        const id = getRowId(row), checked = selected.includes(id)
        return <tr key={id} className="border-t border-border">
          {selectable && <td className="px-3 py-2"><input type="checkbox" aria-label={"Select row "+id} checked={checked}
            onChange={e => setSelected(e.target.checked ? [...selected,id] : selected.filter(v => v !== id))} /></td>}
          {columns.map(c => <td key={c.id} className="px-3 py-2">{c.cell(row)}</td>)}
        </tr>
      }) : <tr><td colSpan={Math.max(1,columns.length+(selectable?1:0))} className="p-4 text-muted-foreground">{emptyMessage}</td></tr>}</tbody>
    </table>
  </div>
}
