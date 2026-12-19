"use client"

import { useState } from "react"
import { StickyBanner } from "@/components/spectrumui/sticky-banner"

export default function StickyBannerDemo() {
  const [key, setKey] = useState(0)
  return (
    <div className="mx-auto w-full max-w-xl space-y-3 p-4">
      <StickyBanner key={key} actionLabel="View release" onAction={() => setKey((k) => k + 1)}>
        Velocity UI Labs now ships 480+ typed components and MCP metadata.
      </StickyBanner>
      <button
        type="button"
        onClick={() => setKey((k) => k + 1)}
        className="rounded-md border border-neutral-200 px-2.5 py-1 text-xs dark:border-neutral-800"
      >
        Reset banner
      </button>
    </div>
  )
}
