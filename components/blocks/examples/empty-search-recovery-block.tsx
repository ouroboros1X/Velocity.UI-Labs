"use client"

import { EmptySearchRecoveryBlock, type EmptySearchRecoveryBlockVariant } from "@/components/velocity/library/blocks/empty-states/empty-search-recovery-block"

export function Demo({ variant = "Suggested" }: { variant?: string }) {
  return <EmptySearchRecoveryBlock variant={variant as EmptySearchRecoveryBlockVariant} />
}

export default Demo
