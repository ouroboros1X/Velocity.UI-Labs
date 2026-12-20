"use client"

import { InvoiceHistoryTableBlock, type InvoiceHistoryTableBlockVariant } from "@/components/velocity/library/blocks/pricing/invoice-history-table-block"

export function Demo({ variant = "Detailed" }: { variant?: string }) {
  return <InvoiceHistoryTableBlock variant={variant as InvoiceHistoryTableBlockVariant} />
}

export default Demo
