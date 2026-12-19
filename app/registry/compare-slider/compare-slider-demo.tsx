"use client"

import { CompareSlider } from "@/components/spectrumui/compare-slider"

export default function CompareSliderDemo() {
  return (
    <CompareSlider
      className="mx-auto max-w-lg"
      before={
        <div className="flex h-full w-full items-center justify-center bg-neutral-100 p-6 text-center dark:bg-neutral-900">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">Before</p>
            <p className="mt-1 text-sm font-semibold text-neutral-800 dark:text-neutral-200">Plain Layout Wireframe</p>
          </div>
        </div>
      }
      after={
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-600 to-purple-700 p-6 text-center text-white">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-sky-200">After</p>
            <p className="mt-1 text-sm font-semibold">Styled Production Surface</p>
          </div>
        </div>
      }
    />
  )
}
