"use client"

import { FaqSearchAccordionBlock, type FaqSearchAccordionBlockVariant } from "@/components/spectrumui/blocks/pricing/faq-search-accordion-block"

export function Demo({ variant = "Standard" }: { variant?: string }) {
  return <FaqSearchAccordionBlock variant={variant as FaqSearchAccordionBlockVariant} />
}

export default Demo
