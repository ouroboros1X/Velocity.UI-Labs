"use client"

import { NotificationDigestRulesBlock, type NotificationDigestRulesBlockVariant } from "@/components/spectrumui/blocks/footers/notification-digest-rules-block"

export function Demo({ variant = "Matrix" }: { variant?: string }) {
  return <NotificationDigestRulesBlock variant={variant as NotificationDigestRulesBlockVariant} />
}

export default Demo
