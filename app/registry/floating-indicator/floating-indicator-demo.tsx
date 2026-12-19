"use client"

import { useRef, useState } from "react"
import { FloatingIndicator } from "@/components/spectrumui/floating-indicator"

const TABS = ["Overview", "Props", "Registry", "MCP"]

export default function FloatingIndicatorDemo() {
  const [active, setActive] = useState(0)
  const parentRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  return (
    <div className="flex justify-center p-6">
      <div
        ref={parentRef}
        role="tablist"
        className="relative inline-flex items-center gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1 dark:border-neutral-800 dark:bg-neutral-900"
      >
        <FloatingIndicator target={tabRefs.current[active] ?? null} parent={parentRef.current} />
        {TABS.map((label, idx) => (
          <button
            key={label}
            ref={(el) => {
              tabRefs.current[idx] = el
            }}
            type="button"
            role="tab"
            aria-selected={active === idx}
            onClick={() => setActive(idx)}
            className={`relative z-10 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
              active === idx ? "text-white dark:text-neutral-950" : "text-neutral-600 dark:text-neutral-400"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
