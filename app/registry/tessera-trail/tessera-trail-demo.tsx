'use client'

import { TesseraTrail } from '@/components/spectrumui/tessera-trail'

export default function TesseraTrailDemo() {
  return (
    <TesseraTrail className="mx-auto w-full max-w-3xl rounded-2xl border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
      <div className="grid min-h-60 place-items-center px-6 text-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-neutral-500">Move your pointer</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">Leave a little trail</h3>
        </div>
      </div>
    </TesseraTrail>
  )
}
