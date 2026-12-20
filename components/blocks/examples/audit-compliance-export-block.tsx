"use client"

import { AuditComplianceExportBlock, type AuditComplianceExportBlockVariant } from "@/components/velocity/library/blocks/tables/audit-compliance-export-block"

export function Demo({ variant = "Export" }: { variant?: string }) {
  return <AuditComplianceExportBlock variant={variant as AuditComplianceExportBlockVariant} />
}

export default Demo
