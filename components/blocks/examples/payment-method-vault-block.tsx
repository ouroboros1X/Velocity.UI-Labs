"use client"

import { PaymentMethodVaultBlock, type PaymentMethodVaultBlockVariant } from "@/components/velocity/library/blocks/pricing/payment-method-vault-block"

export function Demo({ variant = "Cards" }: { variant?: string }) {
  return <PaymentMethodVaultBlock variant={variant as PaymentMethodVaultBlockVariant} />
}

export default Demo
