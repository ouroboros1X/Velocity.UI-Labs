"use client"

import * as React from "react"

export interface MasonryGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: 2 | 3 | 4
  gap?: number | string
  children: React.ReactNode
}

/** Responsive multi-column CSS masonry layout distributing variable-height cards cleanly across vertical tracks. */
export function MasonryGrid({
  columns = 3,
  gap = "1rem",
  className,
  style,
  children,
  ...props
}: MasonryGridProps) {
  const childArray = React.Children.toArray(children)
  const colsClass =
    columns === 2
      ? "columns-1 sm:columns-2"
      : columns === 4
        ? "columns-1 sm:columns-2 lg:columns-4"
        : "columns-1 sm:columns-2 md:columns-3"

  return (
    <div
      className={["w-full", colsClass, className].filter(Boolean).join(" ")}
      style={{ columnGap: gap, ...style }}
      {...props}
    >
      {childArray.map((child, idx) => (
        <div key={idx} className="break-inside-avoid" style={{ marginBottom: gap }}>
          {child}
        </div>
      ))}
    </div>
  )
}
