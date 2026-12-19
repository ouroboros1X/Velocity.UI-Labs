"use client"

import { CheckoutUpsellAddonBlock, type CheckoutUpsellAddonBlockVariant } from "@/components/spectrumui/blocks/pricing/checkout-upsell-addon-block"

export function Demo({ variant = "Checklist" }: { variant?: string }) {
  return <CheckoutUpsellAddonBlock variant={variant as CheckoutUpsellAddonBlockVariant} />
}

export default Demo
