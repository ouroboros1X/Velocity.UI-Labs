'use client'

import * as React from 'react'
import { SignalType } from '@/components/spectrumui/signal-type'

export default function SignalTypeDemo() {
  const signal = React.useRef<{ ignite: () => void; cycle: () => void; powerDown: () => void }>(null)
  return <div className="flex min-h-64 flex-col items-center justify-center gap-6 px-6 py-10 text-center">
    <SignalType signalRef={signal} text="Open to possibility" trigger="mount" className="text-4xl font-semibold tracking-tight sm:text-6xl" />
    <div className="flex flex-wrap justify-center gap-2"><button type="button" onClick={() => signal.current?.ignite()} className="rounded-full border border-neutral-300 px-4 py-2 text-sm dark:border-neutral-700">Ignite</button><button type="button" onClick={() => signal.current?.cycle()} className="rounded-full border border-neutral-300 px-4 py-2 text-sm dark:border-neutral-700">Power cycle</button><button type="button" onClick={() => signal.current?.powerDown()} className="rounded-full border border-neutral-300 px-4 py-2 text-sm dark:border-neutral-700">Power down</button></div>
  </div>
}
