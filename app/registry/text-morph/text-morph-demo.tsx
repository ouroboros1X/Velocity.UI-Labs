'use client'

import * as React from 'react'
import { TextMorph } from '@/components/spectrumui/text-morph'

export default function TextMorphDemo() {
  const morph = React.useRef<{ next: () => void; goTo: (index: number) => void }>(null)
  return <div className="flex min-h-64 flex-col items-center justify-center gap-6 px-6 py-10 text-center">
    <p className="text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-6xl">Imagine, <TextMorph textRef={morph} words={['create','explore','launch']} trigger="auto" startOnView={false} className="text-orange-500" /></p>
    <button type="button" onClick={() => morph.current?.next()} className="rounded-full border border-neutral-300 px-4 py-2 text-sm dark:border-neutral-700">Next phrase</button>
  </div>
}
