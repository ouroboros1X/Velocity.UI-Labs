"use client"

import { Marquee } from "@/components/spectrumui/marquee"

const ITEMS = ["Velocity UI", "Velocity Labs", "Velocity MCP", "Velocity CLI", "Velocity 3D", "Velocity Blocks", "Velocity Kit"]

export default function MarqueeDemo() {
  return (
    <div className="w-full space-y-3 py-6">
      <Marquee duration={18}>
        {ITEMS.map((item) => (
          <div
            key={item}
            className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-800 shadow-xs dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200"
          >
            {item}
          </div>
        ))}
      </Marquee>
      <Marquee duration={22} reverse>
        {ITEMS.map((item) => (
          <div
            key={item}
            className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
          >
            {item}
          </div>
        ))}
      </Marquee>
    </div>
  )
}
