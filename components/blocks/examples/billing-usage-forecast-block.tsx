"use client"

import { BillingUsageForecastBlock, type BillingUsageForecastBlockVariant } from "@/components/velocity/library/blocks/pricing/billing-usage-forecast-block"

export function Demo({ variant = "Forecast" }: { variant?: string }) {
  return <BillingUsageForecastBlock variant={variant as BillingUsageForecastBlockVariant} />
}

export default Demo
