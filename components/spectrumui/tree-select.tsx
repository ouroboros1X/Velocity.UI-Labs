"use client"

import * as React from "react"
import { Check, ChevronDown, ChevronRight, Minus, Search, X } from "lucide-react"

export interface TreeSelectNode {
  value: string
  label: string
  disabled?: boolean
  children?: readonly TreeSelectNode[]
}

export interface TreeSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  treeData: readonly TreeSelectNode[]
  value?: string[]
  defaultValue?: string[]
  multiple?: boolean
  checkable?: boolean
  searchable?: boolean
  placeholder?: string
  onChange?: (values: string[]) => void
}

function getAllLeafValues(node: TreeSelectNode): string[] {
  if (!node.children || node.children.length === 0) return node.disabled ? [] : [node.value]
  return node.children.flatMap(getAllLeafValues)
}

function indexLabels(nodes: readonly TreeSelectNode[], map = new Map<string, string>()): Map<string, string> {
  for (const n of nodes) {
    map.set(n.value, n.label)
    if (n.children) indexLabels(n.children, map)
  }
  return map
}

function filterTreeData(nodes: readonly TreeSelectNode[], query: string): TreeSelectNode[] {
  if (!query) return [...nodes]
  const q = query.toLowerCase()
  const out: TreeSelectNode[] = []
  for (const n of nodes) {
    const children = n.children ? filterTreeData(n.children, query) : []
    if (n.label.toLowerCase().includes(q) || children.length > 0) {
      out.push({ ...n, children })
    }
  }
  return out
}

/** Hierarchical tree dropdown selector supporting single selection, cascading multi-check and branch search. */
export function TreeSelect({
  treeData,
  value,
  defaultValue = [],
  multiple = true,
  checkable = true,
  searchable = true,
  placeholder = "Choose items...",
  onChange,
  className,
  ...props
}: TreeSelectProps) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [internal, setInternal] = React.useState<string[]>(defaultValue)
  const [expanded, setExpanded] = React.useState<Set<string>>(() => new Set(treeData.map((n) => n.value)))
  const rootRef = React.useRef<HTMLDivElement>(null)

  const selected = value !== undefined ? value : internal
  const selectedSet = React.useMemo(() => new Set(selected), [selected])
  const labels = React.useMemo(() => indexLabels(treeData), [treeData])
  const filtered = React.useMemo(() => filterTreeData(treeData, query.trim()), [treeData, query])

  React.useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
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

  const commit = (next: string[]) => {
    if (value === undefined) setInternal(next)
    onChange?.(next)
  }

  const toggleNode = (node: TreeSelectNode) => {
    if (node.disabled) return
    if (!multiple) {
      commit([node.value])
      setOpen(false)
      return
    }
    const leaves = getAllLeafValues(node)
    const allChecked = leaves.length > 0 && leaves.every((v) => selectedSet.has(v))
    const next = new Set(selectedSet)
    for (const v of leaves) {
      if (allChecked) next.delete(v)
      else next.add(v)
    }
    commit([...next])
  }

  const renderNodes = (nodes: readonly TreeSelectNode[], depth = 0) =>
    nodes.map((node) => {
      const hasKids = Boolean(node.children?.length)
      const isOpen = Boolean(query.trim()) || expanded.has(node.value)
      const leaves = getAllLeafValues(node)
      const checkedCount = leaves.filter((v) => selectedSet.has(v)).length
      const allChecked = leaves.length > 0 && checkedCount === leaves.length
      const indeterminate = checkedCount > 0 && checkedCount < leaves.length

      return (
        <div key={node.value}>
          <div
            style={{ paddingLeft: `${8 + depth * 16}px` }}
            className="flex items-center gap-1.5 rounded-lg pr-2 py-1.5 text-xs hover:bg-neutral-100/80 dark:hover:bg-neutral-900"
          >
            <button
              type="button"
              aria-label={isOpen ? `Collapse ${node.label}` : `Expand ${node.label}`}
              disabled={!hasKids}
              onClick={() =>
                setExpanded((prev) => {
                  const next = new Set(prev)
                  if (next.has(node.value)) next.delete(node.value)
                  else next.add(node.value)
                  return next
                })
              }
              className="flex size-4 shrink-0 items-center justify-center text-neutral-400 disabled:opacity-0"
            >
              <ChevronRight className={`size-3.5 transition-transform ${isOpen ? "rotate-90" : ""}`} />
            </button>

            <button
              type="button"
              disabled={node.disabled}
              onClick={() => toggleNode(node)}
              className="flex flex-1 items-center gap-2 text-left text-neutral-800 disabled:opacity-40 dark:text-neutral-200"
            >
              {multiple && checkable ? (
                <span
                  aria-hidden="true"
                  className={[
                    "flex size-3.5 shrink-0 items-center justify-center rounded border",
                    allChecked || indeterminate
                      ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-950"
                      : "border-neutral-300 dark:border-neutral-700",
                  ].join(" ")}
                >
                  {allChecked ? <Check className="size-2.5" /> : indeterminate ? <Minus className="size-2.5" /> : null}
                </span>
              ) : null}
              <span className="truncate">{node.label}</span>
              {!multiple && selectedSet.has(node.value) ? <Check className="ml-auto size-3.5 text-emerald-500" /> : null}
            </button>
          </div>
          {hasKids && isOpen ? renderNodes(node.children!, depth + 1) : null}
        </div>
      )
    })

  return (
    <div ref={rootRef} className={["relative w-full max-w-sm", className].filter(Boolean).join(" ")} {...props}>
      <div
        role="combobox"
        tabIndex={0}
        aria-expanded={open}
        aria-haspopup="tree"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            setOpen((v) => !v)
          }
        }}
        className="flex min-h-9 w-full cursor-pointer flex-wrap items-center justify-between gap-1.5 rounded-xl border border-neutral-200 bg-white px-2.5 py-1.5 text-xs shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-neutral-800 dark:bg-neutral-950"
      >
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
          {selected.length === 0 ? (
            <span className="px-1 text-neutral-400 dark:text-neutral-500">{placeholder}</span>
          ) : multiple ? (
            selected.map((val) => (
              <span
                key={val}
                className="inline-flex items-center gap-1 rounded-md bg-neutral-100 px-1.5 py-0.5 text-[11px] font-medium text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
              >
                {labels.get(val) ?? val}
                <button
                  type="button"
                  aria-label={`Remove ${labels.get(val) ?? val}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    commit(selected.filter((x) => x !== val))
                  }}
                  className="text-neutral-400 hover:text-neutral-700 dark:hover:text-white"
                >
                  <X className="size-3" />
                </button>
              </span>
            ))
          ) : (
            <span className="px-1 text-neutral-900 dark:text-neutral-100">{labels.get(selected[0]) ?? selected[0]}</span>
          )}
        </div>
        <ChevronDown className={`size-4 shrink-0 text-neutral-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </div>

      {open ? (
        <div className="absolute left-0 top-full z-40 mt-1.5 w-full overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-lg dark:border-neutral-800 dark:bg-neutral-950">
          {searchable ? (
            <div className="flex items-center gap-2 border-b border-neutral-200 px-3 py-2 dark:border-neutral-800">
              <Search className="size-3.5 text-neutral-400" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tree..."
                aria-label="Search tree options"
                className="w-full bg-transparent text-xs outline-none placeholder:text-neutral-400"
              />
            </div>
          ) : null}
          <div role="tree" className="max-h-56 overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <p className="py-5 text-center text-xs text-neutral-500">No matching nodes.</p>
            ) : (
              renderNodes(filtered)
            )}
          </div>
        </div>
      ) : null}
    </div>
  )
}
