"use client"

import { ErrorBoundaryRecoveryBlock, type ErrorBoundaryRecoveryBlockVariant } from "@/components/velocity/library/blocks/empty-states/error-boundary-recovery-block"

export function Demo({ variant = "Detailed" }: { variant?: string }) {
  return <ErrorBoundaryRecoveryBlock variant={variant as ErrorBoundaryRecoveryBlockVariant} />
}

export default Demo
