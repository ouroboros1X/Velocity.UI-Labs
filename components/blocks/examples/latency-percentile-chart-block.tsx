"use client"

import { LatencyPercentileChartBlock, type LatencyPercentileChartBlockVariant } from "@/components/velocity/library/blocks/charts/latency-percentile-chart-block"

export function Demo({ variant = "Regions" }: { variant?: string }) {
  return <LatencyPercentileChartBlock variant={variant as LatencyPercentileChartBlockVariant} />
}

export default Demo
