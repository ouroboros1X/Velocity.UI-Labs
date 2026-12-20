"use client"

import { SubscriptionPauseFlowBlock, type SubscriptionPauseFlowBlockVariant } from "@/components/velocity/library/blocks/pricing/subscription-pause-flow-block"

export function Demo({ variant = "Options" }: { variant?: string }) {
  return <SubscriptionPauseFlowBlock variant={variant as SubscriptionPauseFlowBlockVariant} />
}

export default Demo
