"use client"

import * as React from "react"

export interface TracingBeamSection {
  id: string
  badge?: string
  title: string
  content: React.ReactNode
}

export interface TracingBeamProps extends React.HTMLAttributes<HTMLDivElement> {
  sections: TracingBeamSection[]
  accentColor?: string
  maxHeight?: number | string
}

/** Scroll-linked vertical tracing beam indicator synchronizing luminous track fill and milestone nodes with scroll position. */
export function TracingBeam({
  sections,
  accentColor = "#38bdf8",
  maxHeight = 360,
  className,
  ...props
}: TracingBeamProps) {
  const scrollerRef = React.useRef<HTMLDivElement>(null)
  const [progress, setProgress] = React.useState(0.25)

  const handleScroll = () => {
    const el = scrollerRef.current
    if (!el) return
    const scrollable = Math.max(1, el.scrollHeight - el.clientHeight)
    setProgress(Math.max(0.08, Math.min(1, el.scrollTop / scrollable)))
  }

  return (
    <div
      ref={scrollerRef}
      onScroll={handleScroll}
      className={[
        "relative overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-5 pl-12 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ maxHeight }}
      {...props}
    >
      {/* Left vertical SVG tracing track */}
      <div aria-hidden="true" className="pointer-events-none absolute left-5 top-6 bottom-6 w-4">
        <div className="mx-auto h-full w-0.5 rounded-full bg-neutral-200 dark:bg-neutral-800" />
        <div
          className="mx-auto -mt-full w-0.5 rounded-full transition-all duration-150"
          style={{
            height: `${Math.round(progress * 100)}%`,
            background: `linear-gradient(180deg, ${accentColor}, #a855f7)`,
            boxShadow: `0 0 10px ${accentColor}`,
          }}
        />
        <span
          className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow dark:border-neutral-950"
          style={{ top: `${Math.round(progress * 100)}%`, backgroundColor: accentColor }}
        />
      </div>

      <div className="space-y-6">
        {sections.map((section, idx) => (
          <section key={section.id} className="space-y-1.5">
            {section.badge ? (
              <span className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                {section.badge}
              </span>
            ) : null}
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {idx + 1}. {section.title}
            </h3>
            <div className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
              {section.content}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
