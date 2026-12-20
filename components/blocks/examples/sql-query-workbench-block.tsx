"use client"

import { SqlQueryWorkbenchBlock, type SqlQueryWorkbenchBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/sql-query-workbench-block"

export function Demo({ variant = "Split" }: { variant?: string }) {
  return <SqlQueryWorkbenchBlock variant={variant as SqlQueryWorkbenchBlockVariant} />
}

export default Demo
