"use client"

import { CohortRetentionTableBlock, type CohortRetentionTableBlockVariant } from "@/components/velocity/library/blocks/charts/cohort-retention-table-block"

export function Demo({ variant = "All" }: { variant?: string }) {
  return <CohortRetentionTableBlock variant={variant as CohortRetentionTableBlockVariant} />
}

export default Demo
