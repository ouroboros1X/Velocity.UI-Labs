"use client"

import * as React from "react"

export interface StickyScrollChapter {
  id: string
  title: string
  description: string
  preview: React.ReactNode
}

export interface StickyScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  chapters: StickyScrollChapter[]
}

/** Synchronized two-column narrative showcase pairing scrollable step triggers with a sticky right visual preview stage. */
export function StickyScroll({ chapters, className, ...props }: StickyScrollProps) {
  const [active, setActive] = React.useState(0)
  const current = chapters[active] ?? chapters[0]

  return (
    <div
      className={[
        "grid w-full grid-cols-1 gap-4 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 md:grid-cols-2",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
        {chapters.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => setActive(idx)}
            onMouseEnter={() => setActive(idx)}
            className={`w-full rounded-xl border p-3.5 text-left transition ${
              active === idx
                ? "border-sky-500/50 bg-sky-500/5 dark:bg-sky-500/10"
                : "border-neutral-200/80 opacity-65 hover:opacity-100 dark:border-neutral-800"
            }`}
          >
            <h4 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{ch.title}</h4>
            <p className="mt-1 text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-400">
              {ch.description}
            </p>
          </button>
        ))}
      </div>

      <div className="flex min-h-56 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-950 p-5 text-white dark:border-neutral-800">
        {current?.preview}
      </div>
    </div>
  )
}
