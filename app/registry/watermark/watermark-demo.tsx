"use client"

import { Watermark } from "@/components/spectrumui/watermark"

export default function WatermarkDemo() {
  return (
    <Watermark content={["Velocity UI", "Confidential Draft"]} className="w-full rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <div className="space-y-2 p-8">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">Protected Surface</p>
        <h3 className="text-lg font-semibold">Q4 Component Release Specification</h3>
        <p className="max-w-md text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
          This container renders a HiDPI repeating rotated canvas watermark protected by a MutationObserver guard.
        </p>
      </div>
    </Watermark>
  )
}
