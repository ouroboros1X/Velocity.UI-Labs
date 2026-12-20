"use client"

import { OnboardingChecklistProgressBlock, type OnboardingChecklistProgressBlockVariant } from "@/components/velocity/library/blocks/empty-states/onboarding-checklist-progress-block"

export function Demo({ variant = "Checklist" }: { variant?: string }) {
  return <OnboardingChecklistProgressBlock variant={variant as OnboardingChecklistProgressBlockVariant} />
}

export default Demo
