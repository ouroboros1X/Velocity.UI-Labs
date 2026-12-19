"use client"

import { CartDrawerSummaryBlock, type CartDrawerSummaryBlockVariant } from "@/components/spectrumui/blocks/pricing/cart-drawer-summary-block"

export function Demo({ variant = "Drawer" }: { variant?: string }) {
  return <CartDrawerSummaryBlock variant={variant as CartDrawerSummaryBlockVariant} />
}

export default Demo
