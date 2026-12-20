"use client"

import { DataExportSchedulerBlock, type DataExportSchedulerBlockVariant } from "@/components/velocity/library/blocks/tables/data-export-scheduler-block"

export function Demo({ variant = "Schedule" }: { variant?: string }) {
  return <DataExportSchedulerBlock variant={variant as DataExportSchedulerBlockVariant} />
}

export default Demo
