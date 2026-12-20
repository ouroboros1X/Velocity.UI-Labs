"use client"

import { FeatureFlagRolloutBlock, type FeatureFlagRolloutBlockVariant } from "@/components/velocity/library/blocks/tables/feature-flag-rollout-block"

export function Demo({ variant = "Production" }: { variant?: string }) {
  return <FeatureFlagRolloutBlock variant={variant as FeatureFlagRolloutBlockVariant} />
}

export default Demo
