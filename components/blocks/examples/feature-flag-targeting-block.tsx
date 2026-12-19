"use client"

import { FeatureFlagTargetingBlock, type FeatureFlagTargetingBlockVariant } from "@/components/spectrumui/blocks/tables/feature-flag-targeting-block"

export function Demo({ variant = "Rules" }: { variant?: string }) {
  return <FeatureFlagTargetingBlock variant={variant as FeatureFlagTargetingBlockVariant} />
}

export default Demo
