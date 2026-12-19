"use client"

import { useState } from "react"
import { DeviceFrame } from "@/components/spectrumui/device-frame"

const DEVICES = ["browser", "phone", "tablet"] as const

export default function DeviceFrameDemo() {
  const [variant, setVariant] = useState<(typeof DEVICES)[number]>("browser")
  return (
    <div className="w-full space-y-4 p-4">
      <div className="flex flex-wrap justify-center gap-2">
        {DEVICES.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setVariant(d)}
            aria-pressed={variant === d}
            className={`rounded-md px-3 py-1 text-xs capitalize ${
              variant === d ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-950" : "border border-neutral-200 dark:border-neutral-800"
            }`}
          >
            {d}
          </button>
        ))}
      </div>
      <DeviceFrame variant={variant}>
        <div className="flex flex-col items-center justify-center gap-2 p-8 text-center">
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
            Live Preview
          </span>
          <h4 className="text-base font-semibold">Velocity UI Frame</h4>
          <p className="max-w-xs text-xs text-neutral-500">
            Preview responsive pages across browser, phone and tablet viewports.
          </p>
        </div>
      </DeviceFrame>
    </div>
  )
}
