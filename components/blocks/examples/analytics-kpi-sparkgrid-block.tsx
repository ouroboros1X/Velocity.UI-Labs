"use client"

import { AnalyticsKpiSparkgridBlock, type AnalyticsKpiSparkgridBlockVariant } from "@/components/velocity/library/blocks/charts/analytics-kpi-sparkgrid-block"

export function Demo({ variant = "24h" }: { variant?: string }) {
  return <AnalyticsKpiSparkgridBlock variant={variant as AnalyticsKpiSparkgridBlockVariant} />
}

export default Demo
