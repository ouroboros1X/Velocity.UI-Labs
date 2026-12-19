"use client"

import { EmptyApiKeysBlock, type EmptyApiKeysBlockVariant } from "@/components/spectrumui/blocks/empty-states/empty-api-keys-block"

export function Demo({ variant = "Guided" }: { variant?: string }) {
  return <EmptyApiKeysBlock variant={variant as EmptyApiKeysBlockVariant} />
}

export default Demo
