'use client'

import * as React from 'react'
import { GlyphLottery } from '@/components/spectrumui/glyph-lottery'

export default function GlyphLotteryDemo() {
  const spin = React.useRef<{ spin: () => void }>(null)
  return <div className="flex min-h-64 flex-col items-center justify-center gap-6 px-6 py-10 text-center">
    <GlyphLottery text="Your lucky number" spinRef={spin} trigger="mount" direction="center" className="max-w-full text-neutral-900 dark:text-white" />
    <button type="button" onClick={() => spin.current?.spin()} className="rounded-full border border-neutral-300 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800">Spin again</button>
  </div>
}
