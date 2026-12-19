'use client'

import * as React from 'react'
import { SmokeType } from '@/components/spectrumui/smoke-type'

export default function SmokeTypeDemo() {
  const smoke = React.useRef<{ replay: () => void; condense: () => void; dissolve: () => void }>(null)
  return <div className="flex min-h-64 flex-col items-center justify-center gap-6 px-6 py-10 text-center">
    <SmokeType smokeRef={smoke} text="Out of thin air" trigger="mount" className="text-neutral-900 dark:text-white" />
    <div className="flex gap-2"><button type="button" onClick={() => smoke.current?.replay()} className="rounded-full border border-neutral-300 px-4 py-2 text-sm dark:border-neutral-700">Replay</button><button type="button" onClick={() => smoke.current?.dissolve()} className="rounded-full border border-neutral-300 px-4 py-2 text-sm dark:border-neutral-700">Dissolve</button></div>
  </div>
}
