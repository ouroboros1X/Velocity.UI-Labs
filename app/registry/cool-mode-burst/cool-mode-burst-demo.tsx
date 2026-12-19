"use client"

import { CoolModeBurst } from "@/components/spectrumui/cool-mode-burst"

export default function CoolModeBurstDemo() {
  return (
    <div className="flex justify-center py-6">
      <CoolModeBurst>
        <button
          type="button"
          className="rounded-full bg-neutral-900 px-5 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900"
        >
          Click to Burst Particles
        </button>
      </CoolModeBurst>
    </div>
  )
}
