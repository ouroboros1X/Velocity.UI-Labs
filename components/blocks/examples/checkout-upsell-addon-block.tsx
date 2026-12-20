"use client"

import { CheckoutUpsellAddonBlock, type CheckoutUpsellAddonBlockVariant } from "@/components/velocity/library/blocks/pricing/checkout-upsell-addon-block"

export function Demo({ variant = "Checklist" }: { variant?: string }) {
  return <CheckoutUpsellAddonBlock variant={variant as CheckoutUpsellAddonBlockVariant} />
}

export default Demo
