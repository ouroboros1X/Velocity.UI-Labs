"use client"

import * as React from "react"
import { LoadingOverlay } from "@/components/spectrumui/loading-overlay"

export default function LoadingOverlayDemo() {
  const [loading, setLoading] = React.useState(true)

  return (
    <div className="mx-auto w-full max-w-md space-y-3">
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setLoading((l) => !l)}
          className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
        >
          {loading ? "Hide Overlay" : "Show Overlay"}
        </button>
      </div>
      <LoadingOverlay visible={loading}>
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
          <h4 className="text-sm font-semibold">Protected Workspace Panel</h4>
          <p className="mt-1 text-xs text-neutral-500">
            Overlay blocks interaction with background controls while async requests settle.
          </p>
        </div>
      </LoadingOverlay>
    </div>
  )
}
