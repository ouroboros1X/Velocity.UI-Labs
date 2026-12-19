"use client"

import { PricingFaqSplitBlock, type PricingFaqSplitBlockVariant } from "@/components/spectrumui/blocks/pricing/pricing-faq-split-block"

export function Demo({ variant = "Split" }: { variant?: string }) {
  return <PricingFaqSplitBlock variant={variant as PricingFaqSplitBlockVariant} />
}

export default Demo
