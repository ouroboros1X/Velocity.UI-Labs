"use client"

import { ChangelogReleaseFeedBlock, type ChangelogReleaseFeedBlockVariant } from "@/components/spectrumui/blocks/ai-assistants/changelog-release-feed-block"

export function Demo({ variant = "Timeline" }: { variant?: string }) {
  return <ChangelogReleaseFeedBlock variant={variant as ChangelogReleaseFeedBlockVariant} />
}

export default Demo
