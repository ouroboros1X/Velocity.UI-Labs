"use client"

import { ApiLatencyHeatmapBlock, type ApiLatencyHeatmapBlockVariant } from "@/components/velocity/library/blocks/charts/api-latency-heatmap-block"

export function Demo({ variant = "Grid" }: { variant?: string }) {
  return <ApiLatencyHeatmapBlock variant={variant as ApiLatencyHeatmapBlockVariant} />
}

export default Demo
