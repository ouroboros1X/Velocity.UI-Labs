'use client'

import * as React from 'react'
import { VaporType } from '@/components/spectrumui/vapor-type'

export default function VaporTypeDemo() {
  const vapor = React.useRef<{ next: () => void; replay: () => void }>(null)
  return <div className="flex min-h-64 flex-col items-center justify-center gap-5 px-6 py-10 text-center">
    <VaporType vaporRef={vapor} words={['Imagine','Create','Inspire']} className="text-neutral-900 dark:text-white" />
    <button type="button" onClick={() => vapor.current?.next()} className="rounded-full border border-neutral-300 px-4 py-2 text-sm dark:border-neutral-700">Advance phrase</button>
  </div>
}
