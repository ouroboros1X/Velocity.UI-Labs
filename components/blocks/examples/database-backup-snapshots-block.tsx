"use client"

import { DatabaseBackupSnapshotsBlock, type DatabaseBackupSnapshotsBlockVariant } from "@/components/spectrumui/blocks/tables/database-backup-snapshots-block"

export function Demo({ variant = "Snapshots" }: { variant?: string }) {
  return <DatabaseBackupSnapshotsBlock variant={variant as DatabaseBackupSnapshotsBlockVariant} />
}

export default Demo
