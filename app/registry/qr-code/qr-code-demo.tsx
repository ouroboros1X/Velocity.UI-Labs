"use client"

import { useState } from "react"
import { QRCode } from "@/components/spectrumui/qr-code"

export default function QRCodeDemo() {
  const [variant, setVariant] = useState<"square" | "rounded" | "dots">("rounded")
  const [status, setStatus] = useState<"active" | "expired">("active")

  return (
    <div className="flex flex-col items-center gap-4 p-5">
      <QRCode
        value="https://velocityui.dev"
        variant={variant}
        status={status}
        onRefresh={() => setStatus("active")}
      />
      <div className="flex flex-wrap gap-2">
        {(["square", "rounded", "dots"] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setVariant(v)}
            aria-pressed={variant === v}
            className={`rounded-md border px-2.5 py-1 text-xs capitalize ${
              variant === v ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-950" : "border-neutral-200 dark:border-neutral-800"
            }`}
          >
            {v}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setStatus((s) => (s === "active" ? "expired" : "active"))}
          className="rounded-md border border-neutral-200 px-2.5 py-1 text-xs dark:border-neutral-800"
        >
          Toggle status: {status}
        </button>
      </div>
    </div>
  )
}
