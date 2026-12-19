"use client"

import { OnboardingChecklistBlock, type OnboardingChecklistBlockVariant } from "@/components/spectrumui/blocks/empty-states/onboarding-checklist-block"

export function Demo({ variant = "Guided" }: { variant?: string }) {
  return <OnboardingChecklistBlock variant={variant as OnboardingChecklistBlockVariant} />
}

export default Demo
