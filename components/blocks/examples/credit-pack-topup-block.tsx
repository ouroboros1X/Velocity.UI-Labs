"use client"

import { CreditPackTopupBlock, type CreditPackTopupBlockVariant } from "@/components/velocity/library/blocks/pricing/credit-pack-topup-block"

export function Demo({ variant = "Packs" }: { variant?: string }) {
  return <CreditPackTopupBlock variant={variant as CreditPackTopupBlockVariant} />
}

export default Demo
