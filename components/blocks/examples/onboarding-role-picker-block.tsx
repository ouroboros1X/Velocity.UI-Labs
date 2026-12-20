"use client"

import { OnboardingRolePickerBlock, type OnboardingRolePickerBlockVariant } from "@/components/velocity/library/blocks/empty-states/onboarding-role-picker-block"

export function Demo({ variant = "Cards" }: { variant?: string }) {
  return <OnboardingRolePickerBlock variant={variant as OnboardingRolePickerBlockVariant} />
}

export default Demo
