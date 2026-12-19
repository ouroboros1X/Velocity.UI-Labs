'use client'

import { BlurHighlight } from '@/components/spectrumui/blur-highlight'

export default function BlurHighlightDemo() {
  return (
    <div className="mx-auto flex min-h-64 max-w-2xl items-center px-8 py-12">
      <BlurHighlight
        as="p"
        highlightedBits={["clearer decisions", "less friction"]}
        highlightColor="#f1a36c"
        variant="marker"
        className="text-balance text-2xl font-medium leading-relaxed text-neutral-800 dark:text-neutral-100"
      >
        Thoughtful interfaces make complex work feel lighter, with clearer decisions and less friction at every step.
      </BlurHighlight>
    </div>
  )
}
