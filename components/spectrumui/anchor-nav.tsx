"use client"

import * as React from "react"

export interface AnchorSection {
  id: string
  label: string
  depth?: 1 | 2
}

export interface AnchorNavProps extends React.HTMLAttributes<HTMLElement> {
  sections: AnchorSection[]
  activeId?: string
  onSelectSection?: (id: string) => void
}

/** Smooth table-of-contents anchor rail tracking active section depth with a sliding left indicator bar. */
export function AnchorNav({
  sections,
  activeId,
  onSelectSection,
  className,
  ...props
}: AnchorNavProps) {
  const [internal, setInternal] = React.useState(sections[0]?.id ?? "")
  const current = activeId ?? internal

  return (
    <nav
      aria-label="On this page"
      className={[
        "w-full max-w-xs rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
        On this page
      </p>
      <ul className="space-y-1 border-l border-neutral-200 dark:border-neutral-800">
        {sections.map((s) => {
          const isActive = s.id === current
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => {
                  if (!activeId) setInternal(s.id)
                  onSelectSection?.(s.id)
                }}
                className={`-ml-px block w-full border-l-2 py-1 text-left text-xs transition ${
                  s.depth === 2 ? "pl-5" : "pl-3"
                } ${
                  isActive
                    ? "border-sky-500 font-semibold text-neutral-900 dark:text-neutral-100"
                    : "border-transparent text-neutral-500 hover:border-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-300"
                }`}
              >
                {s.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
