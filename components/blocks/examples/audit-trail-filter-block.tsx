"use client"

import { AuditTrailFilterBlock, type AuditTrailFilterBlockVariant } from "@/components/velocity/library/blocks/tables/audit-trail-filter-block"

export function Demo({ variant = "Detailed" }: { variant?: string }) {
  return <AuditTrailFilterBlock variant={variant as AuditTrailFilterBlockVariant} />
}

export default Demo
