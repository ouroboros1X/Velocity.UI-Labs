"use client"

import { FunnelConversionChartBlock, type FunnelConversionChartBlockVariant } from "@/components/velocity/library/blocks/charts/funnel-conversion-chart-block"

export function Demo({ variant = "Stages" }: { variant?: string }) {
  return <FunnelConversionChartBlock variant={variant as FunnelConversionChartBlockVariant} />
}

export default Demo
