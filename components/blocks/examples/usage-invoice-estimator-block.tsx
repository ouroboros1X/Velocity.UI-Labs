"use client"

import { UsageInvoiceEstimatorBlock, type UsageInvoiceEstimatorBlockVariant } from "@/components/velocity/library/blocks/pricing/usage-invoice-estimator-block"

export function Demo({ variant = "Estimator" }: { variant?: string }) {
  return <UsageInvoiceEstimatorBlock variant={variant as UsageInvoiceEstimatorBlockVariant} />
}

export default Demo
