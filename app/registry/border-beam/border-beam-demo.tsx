"use client"

import { BorderBeam } from "@/components/spectrumui/border-beam"

export default function BorderBeamDemo() {
  return (
    <div className="flex justify-center p-6">
      <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
        <BorderBeam duration={5} colorFrom="#38bdf8" colorTo="#a855f7" />
        <p className="text-xs font-medium uppercase tracking-wider text-sky-600 dark:text-sky-400">Active Frame</p>
        <h3 className="mt-2 text-base font-semibold">Border Beam Highlight</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
          A continuous luminous beam glides around the rounded perimeter of any container without blocking interactions.
        </p>
      </div>
    </div>
  )
}
