"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"

export interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: 2 | 3 | 4
}

/** Responsive asymmetric Bento grid container for feature showcases and dashboards. */
export function BentoGrid({ columns = 3, className, children, ...props }: BentoGridProps) {
  const colsClass =
    columns === 2
      ? "md:grid-cols-2"
      : columns === 4
        ? "md:grid-cols-2 lg:grid-cols-4"
        : "md:grid-cols-3"

  return (
    <div
      className={["grid w-full auto-rows-[minmax(12rem,auto)] grid-cols-1 gap-4", colsClass, className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  )
}

export interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description: string
  icon?: React.ReactNode
  header?: React.ReactNode
  ctaLabel?: string
  href?: string
  onAction?: () => void
  colSpan?: 1 | 2 | 3
}

/** Interactive Bento card with header visual slot, hover elevation and revealed action trigger. */
export function BentoCard({
  title,
  description,
  icon,
  header,
  ctaLabel,
  href,
  onAction,
  colSpan = 1,
  className,
  ...props
}: BentoCardProps) {
  const spanClass = colSpan === 2 ? "md:col-span-2" : colSpan === 3 ? "md:col-span-3" : ""

  return (
    <div
      className={[
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 text-neutral-900 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:hover:border-neutral-700",
        spanClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {header ? (
        <div className="mb-4 overflow-hidden rounded-xl border border-neutral-200/70 bg-neutral-50/70 dark:border-neutral-800/70 dark:bg-neutral-900/50">
          {header}
        </div>
      ) : null}

      <div className="space-y-2 transition-transform duration-200 group-hover:-translate-y-0.5">
        {icon ? (
          <div className="flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            {icon}
          </div>
        ) : null}
        <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
        <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">{description}</p>
      </div>

      {ctaLabel ? (
        <div className="mt-4">
          {href ? (
            <a
              href={href}
              className="inline-flex items-center gap-1 text-xs font-medium text-neutral-900 underline-offset-4 hover:underline dark:text-neutral-100"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onAction}
              className="inline-flex items-center gap-1 text-xs font-medium text-neutral-900 underline-offset-4 hover:underline dark:text-neutral-100"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          )}
        </div>
      ) : null}
    </div>
  )
}
