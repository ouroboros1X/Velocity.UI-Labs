"use client"

import { ElectricBorder } from "@/components/spectrumui/electric-border"

export default function ElectricBorderDemo() {
  return (
    <ElectricBorder className="mx-auto max-w-sm">
      <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Luminous Border Frame</h3>
      <p className="mt-1.5 text-xs text-neutral-600 dark:text-neutral-400">
        Continuous conic gradient perimeter with reduced-motion pause and clean inner contrast.
      </p>
    </ElectricBorder>
  )
}
