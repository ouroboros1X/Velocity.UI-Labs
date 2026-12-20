"use client"

import { PricingFaqSplitBlock, type PricingFaqSplitBlockVariant } from "@/components/velocity/library/blocks/pricing/pricing-faq-split-block"

export function Demo({ variant = "Split" }: { variant?: string }) {
  return <PricingFaqSplitBlock variant={variant as PricingFaqSplitBlockVariant} />
}

export default Demo
