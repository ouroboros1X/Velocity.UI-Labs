'use client'

import * as React from 'react'
import { LuminousType } from '@/components/spectrumui/luminous-type'

export default function LuminousTypeDemo() {
  const lights = React.useRef<{ lightsOn: () => void; lightsOff: () => void }>(null)
  return <div className="flex min-h-64 flex-col items-center justify-center gap-6 px-6 py-10 text-center">
    <LuminousType lightsRef={lights} text="Look a little closer. There is more here than meets the eye." className="text-neutral-900 dark:text-white" />
    <div className="flex gap-2"><button type="button" onClick={() => lights.current?.lightsOn()} className="rounded-full border border-neutral-300 px-4 py-2 text-sm dark:border-neutral-700">Lights on</button><button type="button" onClick={() => lights.current?.lightsOff()} className="rounded-full border border-neutral-300 px-4 py-2 text-sm dark:border-neutral-700">Lights off</button></div>
  </div>
}
