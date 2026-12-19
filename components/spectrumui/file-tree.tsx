"use client"

import * as React from "react"
import { ChevronRight, FileCode2, FileText, Folder, FolderOpen, Search } from "lucide-react"

export type FileTreeStatus = "created" | "modified" | "deleted" | "read"

export interface FileTreeNode {
  id: string
  name: string
  type: "file" | "folder"
  path?: string
  status?: FileTreeStatus
  additions?: number
  deletions?: number
  badge?: string
  children?: readonly FileTreeNode[]
}

export interface FileTreeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  nodes: readonly FileTreeNode[]
  selectedId?: string
  defaultSelectedId?: string
  expandedIds?: readonly string[]
  defaultExpandedIds?: readonly string[]
  searchable?: boolean
  searchPlaceholder?: string
  showDiffStats?: boolean
  onSelect?: (node: FileTreeNode) => void
  onExpandedChange?: (expanded: string[]) => void
}

const statusTone: Record<FileTreeStatus, { label: string; badge: string }> = {
  created: { label: "A", badge: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" },
  modified: { label: "M", badge: "bg-amber-500/15 text-amber-700 dark:text-amber-300" },
  deleted: { label: "D", badge: "bg-rose-500/15 text-rose-700 dark:text-rose-300" },
  read: { label: "R", badge: "bg-sky-500/15 text-sky-700 dark:text-sky-300" },
}

function collectFolderIds(nodes: readonly FileTreeNode[], out: string[] = []): string[] {
  for (const node of nodes) {
    if (node.type === "folder") {
      out.push(node.id)
      if (node.children) collectFolderIds(node.children, out)
    }
  }
  return out
}

function filterTree(nodes: readonly FileTreeNode[], query: string): FileTreeNode[] {
  if (!query) return [...nodes]
  const q = query.toLowerCase()
  const out: FileTreeNode[] = []
  for (const node of nodes) {
    if (node.type === "folder") {
      const children = node.children ? filterTree(node.children, query) : []
      if (node.name.toLowerCase().includes(q) || children.length > 0) {
        out.push({ ...node, children })
      }
    } else if (node.name.toLowerCase().includes(q) || node.path?.toLowerCase().includes(q)) {
      out.push(node)
    }
  }
  return out
}

interface FlatItem {
  node: FileTreeNode
  depth: number
  parentId: string | null
}

function flattenVisible(nodes: readonly FileTreeNode[], expanded: Set<string>, depth = 0, parentId: string | null = null, out: FlatItem[] = []): FlatItem[] {
  for (const node of nodes) {
    out.push({ node, depth, parentId })
    if (node.type === "folder" && expanded.has(node.id) && node.children?.length) {
      flattenVisible(node.children, expanded, depth + 1, node.id, out)
    }
  }
  return out
}

/** Collapsible, keyboard-navigable file tree with search, agent diff statuses and light/dark styling. */
export function FileTree({
  nodes,
  selectedId,
  defaultSelectedId,
  expandedIds,
  defaultExpandedIds,
  searchable = true,
  searchPlaceholder = "Filter files...",
  showDiffStats = true,
  onSelect,
  onExpandedChange,
  className,
  ...props
}: FileTreeProps) {
  const [query, setQuery] = React.useState("")
  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(defaultSelectedId)
  const [internalExpanded, setInternalExpanded] = React.useState<string[]>(() =>
    defaultExpandedIds ? [...defaultExpandedIds] : collectFolderIds(nodes).slice(0, 4),
  )

  const activeId = selectedId !== undefined ? selectedId : internalSelected
  const currentExpanded = expandedIds !== undefined ? [...expandedIds] : internalExpanded

  const filteredNodes = React.useMemo(() => filterTree(nodes, query.trim()), [nodes, query])
  const expandedSet = React.useMemo(() => {
    if (query.trim()) return new Set(collectFolderIds(filteredNodes))
    return new Set(currentExpanded)
  }, [query, filteredNodes, currentExpanded])

  const visibleItems = React.useMemo(() => flattenVisible(filteredNodes, expandedSet), [filteredNodes, expandedSet])
  const rowRefs = React.useRef<Record<string, HTMLButtonElement | null>>({})

  const updateExpanded = (next: string[]) => {
    if (expandedIds === undefined) setInternalExpanded(next)
    onExpandedChange?.(next)
  }

  const toggleFolder = (id: string) => {
    const next = expandedSet.has(id) ? currentExpanded.filter((x) => x !== id) : [...currentExpanded, id]
    updateExpanded(next)
  }

  const selectNode = (node: FileTreeNode) => {
    if (selectedId === undefined) setInternalSelected(node.id)
    onSelect?.(node)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, item: FlatItem, idx: number) => {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      const next = visibleItems[idx + 1]
      if (next) rowRefs.current[next.node.id]?.focus()
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      const prev = visibleItems[idx - 1]
      if (prev) rowRefs.current[prev.node.id]?.focus()
    } else if (event.key === "ArrowRight") {
      if (item.node.type === "folder") {
        event.preventDefault()
        if (!expandedSet.has(item.node.id)) toggleFolder(item.node.id)
        else if (item.node.children?.length) rowRefs.current[item.node.children[0].id]?.focus()
      }
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      if (item.node.type === "folder" && expandedSet.has(item.node.id)) {
        toggleFolder(item.node.id)
      } else if (item.parentId) {
        rowRefs.current[item.parentId]?.focus()
      }
    }
  }

  return (
    <div
      className={[
        "w-full rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-xs dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {searchable ? (
        <div className="flex items-center gap-2 border-b border-neutral-200 px-3 py-2 dark:border-neutral-800">
          <Search className="size-3.5 shrink-0 text-neutral-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full bg-transparent text-xs outline-none placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
          />
        </div>
      ) : null}

      <div role="tree" aria-label="Project file tree" className="max-h-80 overflow-y-auto p-1.5">
        {visibleItems.length === 0 ? (
          <p className="px-3 py-6 text-center text-xs text-neutral-500">No matching files.</p>
        ) : (
          visibleItems.map((item, idx) => {
            const { node, depth } = item
            const isFolder = node.type === "folder"
            const isOpen = isFolder && expandedSet.has(node.id)
            const isSelected = activeId === node.id
            const status = node.status ? statusTone[node.status] : null
            const isCode = /\.(tsx?|jsx?|mjs|json|css)$/i.test(node.name)

            return (
              <button
                key={node.id}
                ref={(el) => {
                  rowRefs.current[node.id] = el
                }}
                type="button"
                role="treeitem"
                aria-expanded={isFolder ? isOpen : undefined}
                aria-selected={isSelected}
                onClick={() => {
                  selectNode(node)
                  if (isFolder) toggleFolder(node.id)
                }}
                onKeyDown={(e) => handleKeyDown(e, item, idx)}
                style={{ paddingLeft: `${8 + depth * 16}px` }}
                className={[
                  "flex w-full items-center gap-1.5 rounded-lg pr-2 py-1.5 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:focus-visible:ring-neutral-600",
                  isSelected
                    ? "bg-neutral-100 font-medium text-neutral-950 dark:bg-neutral-800/90 dark:text-white"
                    : "text-neutral-700 hover:bg-neutral-100/70 dark:text-neutral-300 dark:hover:bg-neutral-900",
                ].join(" ")}
              >
                <span className="flex size-4 shrink-0 items-center justify-center text-neutral-400">
                  {isFolder ? (
                    <ChevronRight
                      className={`size-3.5 transition-transform duration-150 ${isOpen ? "rotate-90" : ""}`}
                      aria-hidden="true"
                    />
                  ) : null}
                </span>
                {isFolder ? (
                  isOpen ? (
                    <FolderOpen className="size-3.5 shrink-0 text-amber-500" aria-hidden="true" />
                  ) : (
                    <Folder className="size-3.5 shrink-0 text-amber-500" aria-hidden="true" />
                  )
                ) : isCode ? (
                  <FileCode2 className="size-3.5 shrink-0 text-sky-500" aria-hidden="true" />
                ) : (
                  <FileText className="size-3.5 shrink-0 text-neutral-400" aria-hidden="true" />
                )}
                <span className="min-w-0 flex-1 truncate">{node.name}</span>
                {showDiffStats && (node.additions !== undefined || node.deletions !== undefined) ? (
                  <span className="flex items-center gap-1 font-mono text-[10px] tabular-nums">
                    {node.additions ? <span className="text-emerald-600 dark:text-emerald-400">+{node.additions}</span> : null}
                    {node.deletions ? <span className="text-rose-600 dark:text-rose-400">-{node.deletions}</span> : null}
                  </span>
                ) : null}
                {node.badge ? (
                  <span className="rounded px-1.5 py-0.5 text-[10px] font-medium bg-neutral-200/80 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                    {node.badge}
                  </span>
                ) : null}
                {status ? (
                  <span className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${status.badge}`}>
                    {status.label}
                  </span>
                ) : null}
              </button>
            )
          })
        )}
      </div>
    </div>
  )
}
