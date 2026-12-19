'use client'

import { ClickSpark } from '@/components/spectrumui/click-spark'

export default function ClickSparkDemo() {
  return (
    <div className="flex min-h-56 w-full items-center justify-center">
      <ClickSpark
        sparkColor="currentColor"
        className="rounded-lg bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:ring-offset-neutral-950"
      >
        Click to spark
      </ClickSpark>
    </div>
  )
}
