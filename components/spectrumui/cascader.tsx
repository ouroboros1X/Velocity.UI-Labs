"use client"

import * as React from "react"
import { Check, ChevronDown, ChevronRight, Search, X } from "lucide-react"

export interface CascaderOption {
  value: string
  label: string
  disabled?: boolean
  children?: readonly CascaderOption[]
}

export interface CascaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  options: readonly CascaderOption[]
  value?: string[]
  defaultValue?: string[]
  onChange?: (path: string[], selectedOptions: CascaderOption[]) => void
  placeholder?: string
  searchable?: boolean
  clearable?: boolean
  separator?: string
  disabled?: boolean
}

function findPathOptions(options: readonly CascaderOption[], path: readonly string[]): CascaderOption[] {
  const result: CascaderOption[] = []
  let level = options
  for (const val of path) {
    const match = level.find((o) => o.value === val)
    if (!match) break
    result.push(match)
    level = match.children ?? []
  }
  return result
}

function collectFlatPaths(
  options: readonly CascaderOption[],
  prefix: CascaderOption[] = [],
  out: Array<{ values: string[]; options: CascaderOption[]; text: string }> = [],
) {
  for (const opt of options) {
    const nextOpts = [...prefix, opt]
    if (!opt.children || opt.children.length === 0) {
      out.push({
        values: nextOpts.map((o) => o.value),
        options: nextOpts,
        text: nextOpts.map((o) => o.label).join(" / "),
      })
    } else {
      collectFlatPaths(opt.children, nextOpts, out)
    }
  }
  return out
}

/** Hierarchical multi-column drill-down selector with path search, keyboard control and clear support. */
export function Cascader({
  options,
  value,
  defaultValue = [],
  onChange,
  placeholder = "Select a path...",
  searchable = true,
  clearable = true,
  separator = " / ",
  disabled = false,
  className,
  ...props
}: CascaderProps) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [internal, setInternal] = React.useState<string[]>(defaultValue)
  const [activePath, setActivePath] = React.useState<string[]>(value ?? defaultValue)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const current = value !== undefined ? value : internal
  const selectedOptions = React.useMemo(() => findPathOptions(options, current), [options, current])
  const flatPaths = React.useMemo(() => collectFlatPaths(options), [options])

  React.useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onOutside)
    document.addEventListener("keydown", onEsc)
    return () => {
      document.removeEventListener("mousedown", onOutside)
      document.removeEventListener("keydown", onEsc)
    }
  }, [])

  const commit = (path: string[]) => {
    if (value === undefined) setInternal(path)
    setActivePath(path)
    onChange?.(path, findPathOptions(options, path))
    setOpen(false)
    setQuery("")
  }

  const columns = React.useMemo(() => {
    const cols: Array<{ level: number; items: readonly CascaderOption[] }> = [{ level: 0, items: options }]
    let cur = options
    for (let i = 0; i < activePath.length; i++) {
      const node = cur.find((o) => o.value === activePath[i])
      if (node?.children?.length) {
        cols.push({ level: i + 1, items: node.children })
        cur = node.children
      } else {
        break
      }
    }
    return cols
  }, [options, activePath])

  const filteredFlat = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return flatPaths.filter((p) => p.text.toLowerCase().includes(q))
  }, [flatPaths, query])

  const displayLabel = selectedOptions.map((o) => o.label).join(separator)

  return (
    <div ref={containerRef} className={["relative w-full max-w-sm", className].filter(Boolean).join(" ")} {...props}>
      <div className="flex items-center">
        <button
          type="button"
          disabled={disabled}
          aria-expanded={open}
          aria-haspopup="listbox"
          onClick={() => {
            if (disabled) return
            setActivePath(current)
            setOpen((v) => !v)
          }}
          className="flex w-full items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-left text-xs text-neutral-900 shadow-xs transition-colors hover:border-neutral-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:border-neutral-700"
        >
          <span className={`truncate ${displayLabel ? "" : "text-neutral-400 dark:text-neutral-500"}`}>
            {displayLabel || placeholder}
          </span>
          <span className="flex shrink-0 items-center gap-1">
            {clearable && current.length > 0 && !disabled ? (
              <span
                role="button"
                tabIndex={0}
                aria-label="Clear selection"
                onClick={(e) => {
                  e.stopPropagation()
                  commit([])
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    e.stopPropagation()
                    commit([])
                  }
                }}
                className="rounded p-0.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
              >
                <X className="size-3.5" />
              </span>
            ) : null}
            <ChevronDown className={`size-4 text-neutral-400 transition-transform ${open ? "rotate-180" : ""}`} />
          </span>
        </button>
      </div>

      {open ? (
        <div className="absolute left-0 top-full z-40 mt-1.5 min-w-full overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-lg dark:border-neutral-800 dark:bg-neutral-950">
          {searchable ? (
            <div className="flex items-center gap-2 border-b border-neutral-200 px-3 py-2 dark:border-neutral-800">
              <Search className="size-3.5 text-neutral-400" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search paths..."
                aria-label="Search cascader paths"
                className="w-full bg-transparent text-xs text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-neutral-100"
              />
            </div>
          ) : null}

          {query.trim() ? (
            <div role="listbox" className="max-h-56 overflow-y-auto p-1">
              {filteredFlat.length === 0 ? (
                <p className="px-3 py-4 text-center text-xs text-neutral-500">No matching path.</p>
              ) : (
                filteredFlat.map((entry) => {
                  const isSelected = entry.values.join("/") === current.join("/")
                  const isDisabled = entry.options.some((o) => o.disabled)
                  return (
                    <button
                      key={entry.values.join("/")}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      disabled={isDisabled}
                      onClick={() => commit(entry.values)}
                      className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs text-neutral-800 hover:bg-neutral-100 disabled:opacity-40 dark:text-neutral-200 dark:hover:bg-neutral-900"
                    >
                      <span className="truncate">{entry.text}</span>
                      {isSelected ? <Check className="size-3.5 text-emerald-500" /> : null}
                    </button>
                  )
                })
              )}
            </div>
          ) : (
            <div className="flex divide-x divide-neutral-200 overflow-x-auto dark:divide-neutral-800">
              {columns.map((col) => (
                <div key={col.level} role="listbox" className="min-w-[148px] max-h-56 overflow-y-auto p-1">
                  {col.items.map((opt) => {
                    const isActive = activePath[col.level] === opt.value
                    const hasChildren = Boolean(opt.children?.length)
                    const nextPath = [...activePath.slice(0, col.level), opt.value]
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        disabled={opt.disabled}
                        onMouseEnter={() => {
                          if (!opt.disabled && hasChildren) setActivePath(nextPath)
                        }}
                        onClick={() => {
                          if (opt.disabled) return
                          if (hasChildren) setActivePath(nextPath)
                          else commit(nextPath)
                        }}
                        className={[
                          "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors disabled:opacity-40",
                          isActive
                            ? "bg-neutral-100 font-medium text-neutral-950 dark:bg-neutral-800 dark:text-white"
                            : "text-neutral-700 hover:bg-neutral-100/70 dark:text-neutral-300 dark:hover:bg-neutral-900",
                        ].join(" ")}
                      >
                        <span className="truncate">{opt.label}</span>
                        {hasChildren ? (
                          <ChevronRight className="size-3.5 shrink-0 text-neutral-400" />
                        ) : current.join("/") === nextPath.join("/") ? (
                          <Check className="size-3.5 shrink-0 text-emerald-500" />
                        ) : null}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}
