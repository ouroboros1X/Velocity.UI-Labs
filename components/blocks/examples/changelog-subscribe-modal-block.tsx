"use client"

import { ChangelogSubscribeModalBlock, type ChangelogSubscribeModalBlockVariant } from "@/components/spectrumui/blocks/footers/changelog-subscribe-modal-block"

export function Demo({ variant = "Email" }: { variant?: string }) {
  return <ChangelogSubscribeModalBlock variant={variant as ChangelogSubscribeModalBlockVariant} />
}

export default Demo
