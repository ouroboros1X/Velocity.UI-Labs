"use client"

import { SpeedingText } from "@/components/spectrumui/speeding-text"

export default function SpeedingTextDemo() {
  return <div className="flex min-h-64 flex-col items-center justify-center gap-7 px-6 py-10 text-center text-neutral-950 dark:text-white">
    <div className="text-5xl font-semibold tracking-tight tabular-nums sm:text-7xl">
      <SpeedingText value={48250} prefix="$" locale="en-US" startOnView={false} />
    </div>
    <div className="text-lg text-neutral-500 dark:text-neutral-400">
      <SpeedingText words={["Build", "Refine", "Launch"]} startOnView={false} interval={1600} replayOnClick />
    </div>
    <p className="text-xs text-neutral-500">Click the words to replay</p>
  </div>
}
