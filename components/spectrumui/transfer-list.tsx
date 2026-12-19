"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Search } from "lucide-react"

export interface TransferItem {
  key: string
  label: string
  description?: string
  disabled?: boolean
}

export interface TransferListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  dataSource: readonly TransferItem[]
  targetKeys?: readonly string[]
  defaultTargetKeys?: readonly string[]
  onChange?: (targetKeys: string[], direction: "left" | "right", movedKeys: string[]) => void
  titles?: readonly [string, string]
  searchable?: boolean
}

/** Dual-pane shuttle transfer list for moving multiple items between available and assigned lists. */
export function TransferList({
  dataSource,
  targetKeys,
  defaultTargetKeys = [],
  onChange,
  titles = ["Available", "Selected"],
  searchable = true,
  className,
  ...props
}: TransferListProps) {
  const [internalTargets, setInternalTargets] = React.useState<string[]>([...defaultTargetKeys])
  const targets = React.useMemo(() => new Set(targetKeys !== undefined ? targetKeys : internalTargets), [targetKeys, internalTargets])
  const [leftChecked, setLeftChecked] = React.useState<Set<string>>(() => new Set())
  const [rightChecked, setRightChecked] = React.useState<Set<string>>(() => new Set())
  const [leftQuery, setLeftQuery] = React.useState("")
  const [rightQuery, setRightQuery] = React.useState("")

  const leftItems = React.useMemo(
    () =>
      dataSource.filter(
        (item) =>
          !targets.has(item.key) &&
          (!leftQuery.trim() || item.label.toLowerCase().includes(leftQuery.trim().toLowerCase())),
      ),
    [dataSource, targets, leftQuery],
  )
  const rightItems = React.useMemo(
    () =>
      dataSource.filter(
        (item) =>
          targets.has(item.key) &&
          (!rightQuery.trim() || item.label.toLowerCase().includes(rightQuery.trim().toLowerCase())),
      ),
    [dataSource, targets, rightQuery],
  )

  const moveRight = () => {
    const moving = [...leftChecked].filter((k) => !dataSource.find((d) => d.key === k)?.disabled)
    if (moving.length === 0) return
    const next = [...targets, ...moving]
    if (targetKeys === undefined) setInternalTargets(next)
    setLeftChecked(new Set())
    onChange?.(next, "right", moving)
  }

  const moveLeft = () => {
    const moving = [...rightChecked].filter((k) => !dataSource.find((d) => d.key === k)?.disabled)
    if (moving.length === 0) return
    const movingSet = new Set(moving)
    const next = [...targets].filter((k) => !movingSet.has(k))
    if (targetKeys === undefined) setInternalTargets(next)
    setRightChecked(new Set())
    onChange?.(next, "left", moving)
  }

  const toggleAll = (items: readonly TransferItem[], checked: Set<string>, setChecked: React.Dispatch<React.SetStateAction<Set<string>>>) => {
    const enabledKeys = items.filter((i) => !i.disabled).map((i) => i.key)
    const allSelected = enabledKeys.length > 0 && enabledKeys.every((k) => checked.has(k))
    setChecked(allSelected ? new Set() : new Set(enabledKeys))
  }

  const renderPane = (
    title: string,
    items: readonly TransferItem[],
    checked: Set<string>,
    setChecked: React.Dispatch<React.SetStateAction<Set<string>>>,
    query: string,
    setQuery: (val: string) => void,
  ) => {
    const enabledKeys = items.filter((i) => !i.disabled).map((i) => i.key)
    const allSelected = enabledKeys.length > 0 && enabledKeys.every((k) => checked.has(k))

    return (
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex items-center justify-between border-b border-neutral-200 px-3 py-2 text-xs dark:border-neutral-800">
          <label className="flex cursor-pointer items-center gap-2 font-medium text-neutral-900 dark:text-neutral-100">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={() => toggleAll(items, checked, setChecked)}
              className="size-3.5 rounded accent-neutral-900 dark:accent-white"
            />
            <span>{title}</span>
          </label>
          <span className="font-mono text-[11px] text-neutral-500">
            {checked.size}/{items.length}
          </span>
        </div>

        {searchable ? (
          <div className="flex items-center gap-1.5 border-b border-neutral-200 px-2.5 py-1.5 dark:border-neutral-800">
            <Search className="size-3.5 text-neutral-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search..."
              aria-label={`Search ${title}`}
              className="w-full bg-transparent text-xs outline-none placeholder:text-neutral-400"
            />
          </div>
        ) : null}

        <div className="h-52 overflow-y-auto p-1">
          {items.length === 0 ? (
            <p className="py-10 text-center text-xs text-neutral-400">No items</p>
          ) : (
            items.map((item) => (
              <label
                key={item.key}
                className={[
                  "flex cursor-pointer items-start gap-2 rounded-lg px-2 py-1.5 text-xs hover:bg-neutral-100/80 dark:hover:bg-neutral-900",
                  item.disabled ? "cursor-not-allowed opacity-45" : "",
                ].join(" ")}
              >
                <input
                  type="checkbox"
                  disabled={item.disabled}
                  checked={checked.has(item.key)}
                  onChange={() =>
                    setChecked((prev) => {
                      const next = new Set(prev)
                      if (next.has(item.key)) next.delete(item.key)
                      else next.add(item.key)
                      return next
                    })
                  }
                  className="mt-0.5 size-3.5 rounded accent-neutral-900 dark:accent-white"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-neutral-900 dark:text-neutral-100">{item.label}</span>
                  {item.description ? <span className="block truncate text-[10.5px] text-neutral-500">{item.description}</span> : null}
                </span>
              </label>
            ))
          )}
        </div>
      </div>
    )
  }

  return (
    <div className={["flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center", className].filter(Boolean).join(" ")} {...props}>
      {renderPane(titles[0], leftItems, leftChecked, setLeftChecked, leftQuery, setLeftQuery)}
      <div className="flex shrink-0 justify-center gap-2 sm:flex-col">
        <button
          type="button"
          onClick={moveRight}
          disabled={leftChecked.size === 0}
          aria-label="Move selected right"
          className="inline-flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-800 shadow-xs hover:bg-neutral-100 disabled:opacity-40 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:bg-neutral-900"
        >
          <ChevronRight className="size-4" />
        </button>
        <button
          type="button"
          onClick={moveLeft}
          disabled={rightChecked.size === 0}
          aria-label="Move selected left"
          className="inline-flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-800 shadow-xs hover:bg-neutral-100 disabled:opacity-40 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:bg-neutral-900"
        >
          <ChevronLeft className="size-4" />
        </button>
      </div>
      {renderPane(titles[1], rightItems, rightChecked, setRightChecked, rightQuery, setRightQuery)}
    </div>
  )
}
