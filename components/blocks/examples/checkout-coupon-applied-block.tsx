"use client"

import { CheckoutCouponAppliedBlock, type CheckoutCouponAppliedBlockVariant } from "@/components/velocity/library/blocks/pricing/checkout-coupon-applied-block"

export function Demo({ variant = "Summary" }: { variant?: string }) {
  return <CheckoutCouponAppliedBlock variant={variant as CheckoutCouponAppliedBlockVariant} />
}

export default Demo
