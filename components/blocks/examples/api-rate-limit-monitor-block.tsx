"use client"

import { ApiRateLimitMonitorBlock, type ApiRateLimitMonitorBlockVariant } from "@/components/spectrumui/blocks/charts/api-rate-limit-monitor-block"

export function Demo({ variant = "Live" }: { variant?: string }) {
  return <ApiRateLimitMonitorBlock variant={variant as ApiRateLimitMonitorBlockVariant} />
}

export default Demo
