"use client"

import { EmptyWebhooksOnboardingBlock, type EmptyWebhooksOnboardingBlockVariant } from "@/components/velocity/library/blocks/empty-states/empty-webhooks-onboarding-block"

export function Demo({ variant = "Guided" }: { variant?: string }) {
  return <EmptyWebhooksOnboardingBlock variant={variant as EmptyWebhooksOnboardingBlockVariant} />
}

export default Demo
