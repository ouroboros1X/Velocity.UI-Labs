"use client"

import { PixelTransition } from "@/components/spectrumui/pixel-transition"

export default function PixelTransitionDemo() {
  return (
    <PixelTransition
      firstContent={
        <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-100 p-6 text-center dark:bg-neutral-900">
          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">State A · Wireframe</p>
          <p className="mt-1 text-xs text-neutral-500">Click anywhere to trigger pixel swap</p>
        </div>
      }
      secondContent={
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-600 to-indigo-700 p-6 text-center text-white">
          <p className="text-sm font-semibold">State B · Rendered UI</p>
          <p className="mt-1 text-xs text-sky-100">Click again to swap back smoothly</p>
        </div>
      }
    />
  )
}
