"use client"

import { RealtimeErrorBudgetBlock, type RealtimeErrorBudgetBlockVariant } from "@/components/velocity/library/blocks/charts/realtime-error-budget-block"

export function Demo({ variant = "SLO" }: { variant?: string }) {
  return <RealtimeErrorBudgetBlock variant={variant as RealtimeErrorBudgetBlockVariant} />
}

export default Demo
