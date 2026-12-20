"use client"

import { RevenueMrrBreakdownBlock, type RevenueMrrBreakdownBlockVariant } from "@/components/velocity/library/blocks/charts/revenue-mrr-breakdown-block"

export function Demo({ variant = "Waterfall" }: { variant?: string }) {
  return <RevenueMrrBreakdownBlock variant={variant as RevenueMrrBreakdownBlockVariant} />
}

export default Demo
