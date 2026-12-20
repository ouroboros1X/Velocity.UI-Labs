"use client"

import { ReleaseCanaryTrafficBlock, type ReleaseCanaryTrafficBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/release-canary-traffic-block"

export function Demo({ variant = "Splitter" }: { variant?: string }) {
  return <ReleaseCanaryTrafficBlock variant={variant as ReleaseCanaryTrafficBlockVariant} />
}

export default Demo
