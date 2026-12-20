"use client"

import { EmptyApiKeysBlock, type EmptyApiKeysBlockVariant } from "@/components/velocity/library/blocks/empty-states/empty-api-keys-block"

export function Demo({ variant = "Guided" }: { variant?: string }) {
  return <EmptyApiKeysBlock variant={variant as EmptyApiKeysBlockVariant} />
}

export default Demo
