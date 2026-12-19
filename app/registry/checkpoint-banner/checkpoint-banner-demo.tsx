"use client"

import { useState } from "react"
import { CheckpointBanner } from "@/components/spectrumui/checkpoint-banner"

export default function CheckpointBannerDemo() {
  const [status, setStatus] = useState("Saved before refactor")
  return (
    <div className="mx-auto w-full max-w-xl space-y-2 p-4">
      <CheckpointBanner
        label="Checkpoint #3 · Registry sync"
        timestamp="2m ago"
        filesChanged={6}
        summary="Cleanly separated aurora-beam and synced standalone payloads."
        onFork={() => setStatus("Branched thread from Checkpoint #3")}
        onRestore={() => setStatus("Restored workspace state to Checkpoint #3")}
      />
      <p className="text-xs text-neutral-500">Status: {status}</p>
    </div>
  )
}
