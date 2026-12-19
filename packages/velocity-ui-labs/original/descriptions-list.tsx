"use client"

import * as React from "react"

export interface DescriptionsItem {
  key?: string
  label: React.ReactNode
  value: React.ReactNode
  span?: 1 | 2 | 3
}

export interface DescriptionsListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode
  extra?: React.ReactNode
  items: DescriptionsItem[]
  columns?: 1 | 2 | 3
  layout?: "horizontal" | "vertical"
  bordered?: boolean
}

/** Structured key-value metadata specification list supporting responsive column spans, horizontal/vertical alignment and bordered grid mode. */
export function DescriptionsList({
  title,
  extra,
  items,
  columns = 2,
  layout = "horizontal",
  bordered = true,
  className,
  ...props
}: DescriptionsListProps) {
  const colsClass =
    columns === 1 ? "grid-cols-1" : columns === 3 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"

  return (
    <div
      className={[
        "w-full rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {title || extra ? (
        <div className="flex items-center justify-between gap-2 border-b border-neutral-200 px-5 py-3.5 dark:border-neutral-800">
          {title ? <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3> : <span />}
          {extra ? <div className="text-xs text-neutral-500">{extra}</div> : null}
        </div>
      ) : null}

      <dl className={["grid", colsClass, bordered ? "divide-y divide-neutral-200 dark:divide-neutral-800" : "gap-4 p-5"].join(" ")}>
        {items.map((item, idx) => {
          const spanClass =
            item.span === 3 ? "sm:col-span-2 lg:col-span-3" : item.span === 2 ? "sm:col-span-2" : ""
          return (
            <div
              key={item.key ?? `${idx}`}
              className={[
                spanClass,
                bordered ? "px-5 py-3" : "",
                layout === "horizontal"
                  ? "flex items-baseline justify-between gap-4"
                  : "flex flex-col gap-1",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <dt className="shrink-0 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                {item.label}
              </dt>
              <dd className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 text-right">
                {item.value}
              </dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
