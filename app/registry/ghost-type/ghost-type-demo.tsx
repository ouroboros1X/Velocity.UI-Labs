'use client'

import * as React from 'react'
import { GhostType } from '@/components/spectrumui/ghost-type'

export default function GhostTypeDemo() {
  const [accepted, setAccepted] = React.useState('')
  return <div className="flex min-h-64 flex-col items-center justify-center gap-5 px-6 py-10">
    <GhostType suggestions={[" into a polished product", " with clear interactions", " that feels effortless"]} onAccept={setAccepted} />
    <p className="min-h-5 text-center text-xs text-neutral-500" aria-live="polite">{accepted ? `Accepted: ${accepted}` : 'Tab or click the faded text to complete'}</p>
  </div>
}
