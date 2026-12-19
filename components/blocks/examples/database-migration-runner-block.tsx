"use client"

import { DatabaseMigrationRunnerBlock, type DatabaseMigrationRunnerBlockVariant } from "@/components/spectrumui/blocks/ai-assistants/database-migration-runner-block"

export function Demo({ variant = "Queue" }: { variant?: string }) {
  return <DatabaseMigrationRunnerBlock variant={variant as DatabaseMigrationRunnerBlockVariant} />
}

export default Demo
