"use client"

import { UsageTierOverageBlock, type UsageTierOverageBlockVariant } from "@/components/velocity/library/blocks/pricing/usage-tier-overage-block"

export function Demo({ variant = "Metered" }: { variant?: string }) {
  return <UsageTierOverageBlock variant={variant as UsageTierOverageBlockVariant} />
}

export default Demo
