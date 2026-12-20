"use client"

import { WebhookSecretRotationBlock, type WebhookSecretRotationBlockVariant } from "@/components/velocity/library/blocks/tables/webhook-secret-rotation-block"

export function Demo({ variant = "DualSecret" }: { variant?: string }) {
  return <WebhookSecretRotationBlock variant={variant as WebhookSecretRotationBlockVariant} />
}

export default Demo
