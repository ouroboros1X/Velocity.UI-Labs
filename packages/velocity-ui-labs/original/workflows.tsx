"use client"

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react"
import { Button } from "../src/button.js"
import { cn } from "../src/utils.js"

const field = "w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
const panel = "grid w-full max-w-sm gap-3 rounded-xl border border-border bg-background p-5 text-foreground"

export function SignInCard({ title = "Sign in", onSubmit, providers = [], signUpHref }: {
  title?: string
  onSubmit: (values: { email: string; password: string }) => void | Promise<void>
  providers?: { id: string; label: string; onSelect: () => void }[]
  signUpHref?: string
}) {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState("")
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const data = new FormData(event.currentTarget)
    setMessage("")
    setBusy(true)
    try {
      await onSubmit({ email: String(data.get("email")), password: String(data.get("password")) })
    } catch {
      setMessage("Sign-in failed. Check your details and try again.")
    } finally { setBusy(false) }
  }
  return <form className={panel} onSubmit={submit} aria-label={title}>
    <h3 className="text-lg font-semibold">{title}</h3>
    <label className="grid gap-1 text-sm">Email<input name="email" type="email" autoComplete="username" required className={field} disabled={busy} /></label>
    <label className="grid gap-1 text-sm">Password<input name="password" type="password" autoComplete="current-password" required className={field} disabled={busy} /></label>
    <Button type="submit" disabled={busy}>{busy ? "Signing in…" : title}</Button>
    {message && <p role="alert" className="text-sm text-destructive">{message}</p>}
    {providers.map(provider => <Button key={provider.id} type="button" variant="outline" onClick={provider.onSelect} disabled={busy}>{provider.label}</Button>)}
    {signUpHref && <a href={signUpHref} className="text-sm underline">Create an account</a>}
  </form>
}

const ratings = [["😞", "Poor"], ["😐", "Fair"], ["🙂", "Good"], ["😄", "Excellent"]]
export function FeedbackCardForm({ question = "How was your experience?", onSubmit }: {
  question?: string; onSubmit: (feedback: { rating: number; comment: string }) => void | Promise<void>
}) {
  const id = useId()
  const [rating, setRating] = useState(0)
  const [state, setState] = useState<"ready" | "sending" | "success" | "error">("ready")
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!rating || state === "sending") return
    const data = new FormData(event.currentTarget)
    setState("sending")
    try { await onSubmit({ rating, comment: String(data.get("comment") ?? "") }); setState("success") }
    catch { setState("error") }
  }
  return <form aria-label={question} onSubmit={submit} className={panel}>
    <fieldset disabled={state === "sending" || state === "success"}>
      <legend className="mb-2 font-medium">{question}</legend>
      <div className="flex gap-2">{ratings.map(([emoji, label], index) => <label key={label} className="cursor-pointer">
        <input type="radio" name={id} checked={rating === index + 1} onChange={() => setRating(index + 1)} className="peer sr-only" aria-label={label} />
        <span aria-hidden="true" className="grid size-10 place-items-center rounded-md border peer-checked:bg-muted peer-focus-visible:ring-2 peer-focus-visible:ring-ring">{emoji}</span>
      </label>)}</div>
      {rating > 0 && state !== "success" && <div className="mt-3 grid gap-2">
        <label className="grid gap-1 text-sm">Comment <textarea name="comment" rows={3} className={field} /></label>
        <Button type="submit">{state === "sending" ? "Sending…" : "Send feedback"}</Button>
      </div>}
    </fieldset>
    {state === "success" && <p role="status">Thanks for your feedback.</p>}
    {state === "error" && <p role="alert">Feedback could not be sent. Try again.</p>}
  </form>
}

export interface KanbanTask { id: string; title: string; description?: string; tags?: string[]; assignee?: string }
export interface KanbanColumn { id: string; title: string; tasks: KanbanTask[] }
export function KanbanBoard({ initialColumns, columns, onMove, onAdd }: {
  initialColumns?: KanbanColumn[]; columns?: KanbanColumn[]; onMove?: (taskId: string, columnId: string) => void; onAdd?: (columnId: string) => void
}) {
  const [local, setLocal] = useState(initialColumns ?? [])
  const [announcement, setAnnouncement] = useState("")
  const id = useId()
  const activeColumns = columns ?? local
  function move(taskId: string, destination: KanbanColumn) {
    const source = activeColumns.find(column => column.tasks.some(task => task.id === taskId))
    const task = source?.tasks.find(item => item.id === taskId)
    if (!task || source?.id === destination.id) return
    if (columns === undefined) setLocal(activeColumns.map(column => {
      if (column.id === destination.id) return { ...column, tasks: [...column.tasks, task] }
      if (column.id === source?.id) return { ...column, tasks: column.tasks.filter(task => task.id !== taskId) }
      return column
    }))
    onMove?.(taskId, destination.id)
    setAnnouncement(`${task.title} moved to ${destination.title}`)
  }
  return <section aria-label="Kanban board" className="w-full">
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-3">
      {activeColumns.map((column, index) => <section key={column.id} aria-labelledby={`${id}-${index}`}
        className="min-h-32 rounded-xl border bg-muted p-3 text-foreground"
        onDragOver={event => { if (event.dataTransfer.types.includes("application/x-vui-task")) event.preventDefault() }}
        onDrop={event => { event.preventDefault(); move(event.dataTransfer.getData("application/x-vui-task"), column) }}>
        <h3 id={`${id}-${index}`} className="mb-3 font-semibold">{column.title} <span className="text-sm text-muted-foreground">{column.tasks.length}</span></h3>
        <ul className="grid gap-2">{column.tasks.map(task => <li key={task.id} draggable
          onDragStart={event => { event.dataTransfer.effectAllowed = "move"; event.dataTransfer.setData("application/x-vui-task", task.id) }}
          className="grid gap-2 rounded-lg border bg-background p-3">
          <strong>{task.title}</strong>
          {task.description && <p className="text-sm text-muted-foreground">{task.description}</p>}
          {task.tags?.length ? <p className="text-xs">{task.tags.join(" · ")}</p> : null}
          {task.assignee && <p className="text-xs text-muted-foreground">Assigned to {task.assignee}</p>}
          <select aria-label={`Move ${task.title}`} className={field} value={column.id} onChange={event => {
            const target = activeColumns.find(item => item.id === event.target.value)
            if (target) move(task.id, target)
          }}>{activeColumns.map(target => <option key={target.id} value={target.id}>{target.title}</option>)}</select>
        </li>)}</ul>
        {onAdd && <Button className="mt-2" variant="ghost" onClick={() => onAdd(column.id)}>Add task</Button>}
      </section>)}
    </div>
    <p role="status" className="sr-only">{announcement}</p>
  </section>
}

export interface MultiSelectOption { value: string; label: string; group?: string; disabled?: boolean }
export function MultipleSelector({ label, options = [], defaultValue = [], value, onValueChange, onSearch, creatable = false, maxSelected = Infinity, disabled }:
  { label: string; options?: MultiSelectOption[]; defaultValue?: MultiSelectOption[]; value?: MultiSelectOption[]; onValueChange?: (value: MultiSelectOption[]) => void;
    onSearch?: (query: string, signal: AbortSignal) => Promise<MultiSelectOption[]>; creatable?: boolean; maxSelected?: number; disabled?: boolean }) {
  const [local, setLocal] = useState(defaultValue)
  const selected = value ?? local
  const [query, setQuery] = useState("")
  const [remote, setRemote] = useState<{ query: string; results: MultiSelectOption[]; failed?: boolean }>()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const id = useId()
  useEffect(() => {
    if (!onSearch || !open) return
    const controller = new AbortController()
    const timeout = setTimeout(() => {
      Promise.resolve().then(() => onSearch(query, controller.signal)).then(results => {
        if (!controller.signal.aborted) setRemote({ query, results })
      }, () => { if (!controller.signal.aborted) setRemote({ query, results: [], failed: true }) })
    }, 200)
    return () => { clearTimeout(timeout); controller.abort() }
  }, [query, onSearch, open])
  const search = query.trim().toLowerCase()
  const candidates = onSearch ? (remote?.query === query ? remote.results : []) : options.filter(item => item.label.toLowerCase().includes(search))
  const loading = onSearch && remote?.query !== query
  const canCreate = creatable && !loading && search && ![...candidates, ...selected].some(item => item.label.toLowerCase() === search || item.value.toLowerCase() === search)
  const available = [...candidates.filter(item => !selected.some(option => option.value === item.value)),
    ...(canCreate ? [{ value: query.trim(), label: query.trim(), group: "Create" }] : [])]
  const selectable = available.filter(item => !item.disabled)
  const focused = selectable[Math.min(active, selectable.length - 1)]
  const groups = [...new Set(available.map(option => option.group ?? ""))]
  const popup = open && !disabled && selected.length < maxSelected
  function update(next: MultiSelectOption[]) {
    if (value === undefined) setLocal(next)
    onValueChange?.(next)
  }
  function add(option: MultiSelectOption) {
    if (option.disabled || disabled || selected.length >= maxSelected) return
    update([...selected, option]); setQuery(""); setActive(0)
  }
  return <div className="relative grid w-full max-w-sm gap-2">
    <label htmlFor={id} className="text-sm font-medium">{label}</label>
    {selected.length > 0 && <div className="flex flex-wrap gap-1">{selected.map(item => <button key={item.value} type="button" disabled={disabled}
      aria-label={`Remove ${item.label}`} onClick={() => update(selected.filter(option => option.value !== item.value))}
      className="rounded-md border bg-muted px-2 py-1 text-xs focus-visible:ring-2 focus-visible:ring-ring">{item.label} ×</button>)}</div>}
    <input id={id} role="combobox" aria-autocomplete="list" aria-expanded={popup} aria-controls={popup ? `${id}-list` : undefined}
      aria-activedescendant={popup && focused ? `${id}-${available.indexOf(focused)}` : undefined}
      className={field} disabled={disabled} value={query} onBlur={() => setOpen(false)} onFocus={() => setOpen(true)}
      onChange={event => { setQuery(event.target.value); setOpen(true); setActive(0) }}
      onKeyDown={event => {
        if (event.key === "Escape") { setOpen(false); return }
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault()
          setOpen(true)
          if (popup && selectable.length) {
            const current = Math.max(0, selectable.indexOf(focused))
            setActive((current + (event.key === "ArrowDown" ? 1 : -1) + selectable.length) % selectable.length)
          }
        }
        if (event.key === "Enter" && popup && focused) { event.preventDefault(); add(focused) }
      }} />
    {popup && <div className="absolute top-full z-10 mt-1 w-full rounded-lg border bg-background p-1 shadow-lg">
      {loading ? <p role="status" className="p-2 text-sm">Searching…</p> : null}
      {!loading && !available.length && <p role="status" className="p-2 text-sm">{remote?.failed ? "Search failed" : "No options"}</p>}
      <ul id={`${id}-list`} role="listbox" aria-label={label} aria-multiselectable="true" className="max-h-48 overflow-auto">
        {groups.map(group => <li key={group} role="presentation">
          <ul role="group" aria-label={group || "Options"}>
            {group && <li role="presentation" className="px-2 text-xs text-muted-foreground">{group}</li>}
            {available.filter(option => (option.group ?? "") === group).map(option => <li role="option" key={option.value} id={`${id}-${available.indexOf(option)}`}
              aria-selected={false} aria-disabled={option.disabled || undefined} onMouseDown={event => event.preventDefault()} onClick={() => add(option)}
              className={cn("cursor-pointer rounded-sm px-2 py-1 text-sm", option === focused && "bg-muted", option.disabled && "opacity-50")}>{option.label}</li>)}
          </ul>
        </li>)}
      </ul>
    </div>}
  </div>
}

export interface StackToast {
  id: string; title: string; description?: string; status?: "neutral" | "info" | "loading" | "success" | "error"
  duration?: number; action?: { label: string; onSelect: () => void }
}
function ToastItem({ toast, dismiss }: { toast: StackToast; dismiss: (id: string) => void }) {
  const origin = useRef<number | null>(null)
  const [paused, pause] = useState(false)
  const dismissRef = useRef(dismiss)
  useEffect(() => { dismissRef.current = dismiss }, [dismiss])
  useEffect(() => {
    const duration = toast.duration ?? (toast.status === "loading" ? 0 : 5000)
    if (!duration || paused) return
    const timeout = setTimeout(() => dismissRef.current(toast.id), duration)
    return () => clearTimeout(timeout)
  }, [paused, toast.id, toast.duration, toast.status])
  return <li className="flex items-start gap-3 rounded-xl border bg-background p-3 text-foreground shadow-sm motion-safe:animate-[vui-reveal_180ms_ease-out]"
    data-status={toast.status ?? "neutral"} onMouseEnter={() => pause(true)} onMouseLeave={() => pause(false)}
    onFocus={() => pause(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) pause(false) }}
    onTouchStart={event => { origin.current = event.touches[0]?.clientX ?? null }}
    onTouchEnd={event => {
      const x = event.changedTouches[0]?.clientX
      if (origin.current !== null && x !== undefined && Math.abs(x - origin.current) > 60) dismiss(toast.id)
      origin.current = null
    }}>
    <div role={toast.status === "error" ? "alert" : "status"} className="grow">
      <strong className={toast.status === "error" ? "text-destructive" : undefined}>{toast.title}</strong>
      {toast.description && <p className="text-sm text-muted-foreground">{toast.description}</p>}
    </div>
    {toast.action && <Button size="sm" variant="outline" onClick={toast.action.onSelect}>{toast.action.label}</Button>}
    <Button size="icon-sm" variant="ghost" onClick={() => dismiss(toast.id)} aria-label={`Dismiss ${toast.title}`}>×</Button>
  </li>
}

export function ToastStack({ initialToasts, toasts, onDismiss, maxVisible = 4, children }: {
  initialToasts?: StackToast[]; toasts?: StackToast[]; onDismiss?: (id: string) => void; maxVisible?: number; children?: ReactNode
}) {
  const [local, setLocal] = useState(initialToasts ?? [])
  const visible = toasts ?? local
  return <section aria-label="Notifications" className="w-full max-w-sm">
    {children}
    <ol className="grid gap-2">{visible.slice(0, Math.max(0, maxVisible)).map(toast => <ToastItem key={toast.id} toast={toast} dismiss={id => {
      if (toasts === undefined) setLocal(current => current.filter(item => item.id !== id))
      onDismiss?.(id)
    }} />)}</ol>
  </section>
}
