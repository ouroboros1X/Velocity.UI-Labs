"use client"

import { ExperimentAbResultsBlock, type ExperimentAbResultsBlockVariant } from "@/components/velocity/library/blocks/charts/experiment-ab-results-block"

export function Demo({ variant = "Comparison" }: { variant?: string }) {
  return <ExperimentAbResultsBlock variant={variant as ExperimentAbResultsBlockVariant} />
}

export default Demo
