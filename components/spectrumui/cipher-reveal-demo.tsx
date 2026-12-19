'use client'

import * as React from 'react'
import { CipherReveal } from '@/components/spectrumui/cipher-reveal'

export default function CipherRevealDemo() {
  const reveal = React.useRef<{ replay: () => void }>(null)
  return (
    <div className="flex min-h-64 flex-col items-center justify-center gap-6 px-6 py-10 text-center">
      <CipherReveal replayRef={reveal} trigger="mount" order="center" text="Ideas into reality" className="max-w-full tracking-tight" />
      <button type="button" onClick={() => reveal.current?.replay()} className="rounded-full border border-neutral-300 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800">
        Replay decode
      </button>
    </div>
  )
}
