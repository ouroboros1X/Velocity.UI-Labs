'use client'

import * as React from 'react'
import { StaggeredText } from '@/components/spectrumui/staggered-text'

export default function StaggeredTextDemo() {
  const [mode, setMode] = React.useState<'words'|'chars'>('words')
  return <div className="flex min-h-64 flex-col items-center justify-center gap-6 px-6 py-10 text-center">
    <StaggeredText key={mode} text="Build faster than ever" segmentBy={mode} staggerDirection="center" className="text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-5xl" />
    <button type="button" onClick={() => setMode(value => value==='words'?'chars':'words')} className="rounded-full border border-neutral-300 px-4 py-2 text-sm dark:border-neutral-700">Switch to {mode==='words'?'character':'word'} sequence</button>
  </div>
}
