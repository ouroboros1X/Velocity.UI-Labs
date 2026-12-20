"use client"

import { FeatureRolloutScheduleBlock, type FeatureRolloutScheduleBlockVariant } from "@/components/velocity/library/blocks/tables/feature-rollout-schedule-block"

export function Demo({ variant = "Schedule" }: { variant?: string }) {
  return <FeatureRolloutScheduleBlock variant={variant as FeatureRolloutScheduleBlockVariant} />
}

export default Demo
