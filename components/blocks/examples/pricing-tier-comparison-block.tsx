"use client"

import { PricingTierComparisonBlock, type PricingTierComparisonBlockVariant } from "@/components/velocity/library/blocks/pricing/pricing-tier-comparison-block"

export function Demo({ variant = "Annual" }: { variant?: string }) {
  return <PricingTierComparisonBlock variant={variant as PricingTierComparisonBlockVariant} />
}

export default Demo
