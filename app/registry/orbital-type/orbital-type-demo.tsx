"use client"

import { OrbitalType } from "@/components/spectrumui/orbital-type"

export default function OrbitalTypeDemo() {
  return <div className="flex min-h-72 items-center justify-center px-6 py-8 text-neutral-900 dark:text-neutral-100">
    <OrbitalType text="Ideas in orbit ·" bands={11} accentColor="#fb923c" />
  </div>
}
