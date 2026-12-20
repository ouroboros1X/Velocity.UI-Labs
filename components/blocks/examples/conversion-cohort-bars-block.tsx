"use client"

import { ConversionCohortBarsBlock, type ConversionCohortBarsBlockVariant } from "@/components/velocity/library/blocks/charts/conversion-cohort-bars-block"

export function Demo({ variant = "Channels" }: { variant?: string }) {
  return <ConversionCohortBarsBlock variant={variant as ConversionCohortBarsBlockVariant} />
}

export default Demo
