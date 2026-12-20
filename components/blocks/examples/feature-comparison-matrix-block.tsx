"use client"

import { FeatureComparisonMatrixBlock, type FeatureComparisonMatrixBlockVariant } from "@/components/velocity/library/blocks/pricing/feature-comparison-matrix-block"

export function Demo({ variant = "All" }: { variant?: string }) {
  return <FeatureComparisonMatrixBlock variant={variant as FeatureComparisonMatrixBlockVariant} />
}

export default Demo
