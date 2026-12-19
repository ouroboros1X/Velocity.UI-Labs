"use client"

import { MacbookScroll } from "@/components/spectrumui/macbook-scroll"

export default function MacbookScrollDemo() {
  return (
    <MacbookScroll>
      <div className="flex h-44 flex-col items-center justify-center bg-gradient-to-br from-sky-900/40 via-neutral-950 to-purple-900/40 p-6 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">Velocity Studio</p>
        <p className="mt-1.5 text-sm font-semibold">Interactive 3D Viewport Frame</p>
      </div>
    </MacbookScroll>
  )
}
