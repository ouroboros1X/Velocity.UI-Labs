"use client"

import { ThreeDLetterSwap } from "@/components/spectrumui/3d-letter-swap"

export default function ThreeDLetterSwapDemo() {
  return <div className="flex min-h-64 flex-col items-center justify-center gap-6 px-6 py-10 text-center">
    <p className="text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-6xl">
      <ThreeDLetterSwap text="Turn the page" className="cursor-default" />
    </p>
    <p className="text-sm text-neutral-500">Move your pointer over the text to flip each letter.</p>
  </div>
}
