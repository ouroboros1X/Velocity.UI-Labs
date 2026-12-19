"use client"

import * as React from "react"
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react"

export interface BookPage {
  id: string
  title: string
  body: string
  tag?: string
}

export interface PageFlipProps extends React.HTMLAttributes<HTMLDivElement> {
  pages: readonly BookPage[]
  defaultPage?: number
  onPageChange?: (pageIndex: number) => void
}

/** Interactive 3D book-style page-flip viewer with fold shading, keyboard navigation and page indicator. */
export function PageFlip({
  pages,
  defaultPage = 0,
  onPageChange,
  className,
  ...props
}: PageFlipProps) {
  const [page, setPage] = React.useState(defaultPage)
  const [turning, setTurning] = React.useState<"next" | "prev" | null>(null)

  const go = (delta: number) => {
    const next = Math.max(0, Math.min(pages.length - 1, page + delta))
    if (next === page) return
    setTurning(delta > 0 ? "next" : "prev")
    setPage(next)
    onPageChange?.(next)
    setTimeout(() => setTurning(null), 260)
  }

  const current = pages[page]
  if (!current) return null

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1)
        else if (e.key === "ArrowLeft") go(-1)
      }}
      className={[
        "mx-auto w-full max-w-md space-y-3 focus-visible:outline-none",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="relative perspective-[1000px]">
        <div
          className={[
            "relative min-h-56 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 text-neutral-900 shadow-md transition-transform duration-300 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100",
            turning === "next" ? "[transform:rotateY(-8deg)]" : turning === "prev" ? "[transform:rotateY(8deg)]" : "",
          ].join(" ")}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/5 to-transparent dark:from-white/5"
          />
          <div className="flex items-center justify-between text-[11px] text-neutral-500">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <BookOpen className="size-3.5" aria-hidden="true" />
              {current.tag ?? "Chapter"}
            </span>
            <span className="font-mono">
              {page + 1} / {pages.length}
            </span>
          </div>
          <h3 className="mt-4 text-lg font-semibold">{current.title}</h3>
          <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">{current.body}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={page === 0}
          onClick={() => go(-1)}
          className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium disabled:opacity-40 dark:border-neutral-800 dark:bg-neutral-950"
        >
          <ChevronLeft className="size-3.5" /> Prev
        </button>
        <div className="flex gap-1.5" aria-hidden="true">
          {pages.map((p, i) => (
            <span
              key={p.id}
              className={`h-1.5 rounded-full transition-all ${i === page ? "w-4 bg-neutral-900 dark:bg-white" : "w-1.5 bg-neutral-300 dark:bg-neutral-700"}`}
            />
          ))}
        </div>
        <button
          type="button"
          disabled={page >= pages.length - 1}
          onClick={() => go(1)}
          className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium disabled:opacity-40 dark:border-neutral-800 dark:bg-neutral-950"
        >
          Next <ChevronRight className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
